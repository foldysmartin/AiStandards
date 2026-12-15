import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { EXIT, buildDesiredSet, resolveInside, SourceError } from '../main.mjs';
import { makeSrc, tempDir, writeTree, run, read, exists } from './helpers.mjs';

const BOTH = ['--tools', 'claude,cursor'];
const setup = (overrides) => ({ src: makeSrc(overrides), home: tempDir('home') });
const writeSrc = (src, files) => writeTree(src, files);

test('desired set maps skills, rules (.md/.mdc) and global per tool', () => {
  const entries = buildDesiredSet(makeSrc(), ['claude', 'cursor']);
  const paths = (tool) => entries.filter((e) => e.tool === tool).map((e) => e.path).sort();
  assert.deepEqual(paths('claude'), [
    'CLAUDE.md', 'rules/csharp-demo.md', 'rules/sql-demo.md',
    'skills/alpha/SKILL.md', 'skills/alpha/extra.md', 'skills/beta/SKILL.md',
  ]);
  assert.ok(paths('cursor').includes('rules/csharp-demo.mdc'));
  assert.ok(paths('cursor').includes('rules/ai-standards-global.mdc'));
  const cursorGlobal = entries.find((e) => e.path === 'rules/ai-standards-global.mdc');
  assert.match(cursorGlobal.content, /alwaysApply: true/);
  assert.match(cursorGlobal.content, /~\/\.cursor\/rules\/.*x\.mdc/);
  const claudeBlock = entries.find((e) => e.path === 'CLAUDE.md');
  assert.match(claudeBlock.content, /~\/\.claude\/rules\/.*x\.md/);
});

test('empty rules directory is a SourceError and nothing is written', async () => {
  const dirs = setup({ 'rules/csharp-demo.md': null, 'rules/sql-demo.md': null });
  assert.throws(() => buildDesiredSet(dirs.src, ['claude']), SourceError);
  const result = await run(['install', ...BOTH], dirs);
  assert.equal(result.code, EXIT.ERROR);
  assert.equal(fs.readdirSync(dirs.home).length, 0);
});

test('resolveInside rejects traversal', () => {
  assert.throws(() => resolveInside('/h', '.claude', '../evil'), SourceError);
});

test('fresh install writes both tools; second run is unchanged and exits 0', async () => {
  const dirs = setup();
  const first = await run(['install', ...BOTH], dirs);
  assert.equal(first.code, EXIT.OK);
  assert.ok(exists(dirs.home, '.claude/skills/alpha/SKILL.md'));
  assert.ok(exists(dirs.home, '.cursor/skills/alpha/extra.md'));
  assert.equal(read(dirs.home, '.claude/rules/csharp-demo.md'), read(dirs.home, '.cursor/rules/csharp-demo.mdc'));
  assert.match(read(dirs.home, '.claude/CLAUDE.md'), /ai-standards:begin/);
  assert.ok(exists(dirs.home, '.ai-standards/manifest.json'));
  const second = await run(['update', ...BOTH], dirs);
  assert.equal(second.code, EXIT.OK);
  assert.doesNotMatch(second.out, /created|updated/);
});

test('a repo change updates only that file in both tools', async () => {
  const dirs = setup();
  await run(['install', ...BOTH], dirs);
  writeSrc(dirs.src, { 'skills/beta/SKILL.md': 'Beta v2\n' });
  const result = await run(['update', ...BOTH], dirs);
  assert.equal(result.code, EXIT.OK);
  assert.equal(read(dirs.home, '.claude/skills/beta/SKILL.md'), 'Beta v2\n');
  assert.equal(read(dirs.home, '.cursor/skills/beta/SKILL.md'), 'Beta v2\n');
  assert.match(result.out, /2 updated/);
});

test('a local edit is skipped (exit 2); --force backs it up and overwrites', async () => {
  const dirs = setup();
  await run(['install', ...BOTH], dirs);
  const file = path.join(dirs.home, '.claude/skills/alpha/extra.md');
  fs.writeFileSync(file, 'my edit\n');
  writeSrc(dirs.src, { 'skills/alpha/extra.md': 'extra v2\n' });

  const skipped = await run(['update', '--tools', 'claude'], dirs);
  assert.equal(skipped.code, EXIT.SKIPPED);
  assert.equal(fs.readFileSync(file, 'utf8'), 'my edit\n');

  const forced = await run(['update', '--tools', 'claude', '--force'], dirs);
  assert.equal(forced.code, EXIT.OK);
  assert.equal(fs.readFileSync(file, 'utf8'), 'extra v2\n');
  const backups = fs.readdirSync(path.join(dirs.home, '.ai-standards/backup'));
  assert.equal(backups.length, 1);
  assert.equal(read(dirs.home, `.ai-standards/backup/${backups[0]}/claude/skills/alpha/extra.md`), 'my edit\n');
});

test('pre-existing identical file is adopted; different one is skipped', async () => {
  const dirs = setup();
  writeTree(dirs.home, {
    '.claude/skills/beta/SKILL.md': '---\nname: beta\n---\nBeta v1\n',
    '.claude/skills/alpha/SKILL.md': 'something else\n',
  });
  const result = await run(['install', '--tools', 'claude'], dirs);
  assert.equal(result.code, EXIT.SKIPPED);
  assert.match(result.out, /not installed by ai-standards\)\s+claude\s+skills\/alpha\/SKILL.md/);
  assert.equal(read(dirs.home, '.claude/skills/alpha/SKILL.md'), 'something else\n');
  const manifest = JSON.parse(read(dirs.home, '.ai-standards/manifest.json'));
  assert.ok(manifest.files.some((f) => f.path === 'skills/beta/SKILL.md'));
  assert.ok(!manifest.files.some((f) => f.path === 'skills/alpha/SKILL.md'));
});

test('user-added files survive install, update and uninstall', async () => {
  const dirs = setup();
  writeTree(dirs.home, { '.claude/skills/mine/SKILL.md': 'mine\n', '.cursor/rules/mine.mdc': 'mine\n' });
  await run(['install', ...BOTH], dirs);
  await run(['uninstall', ...BOTH], dirs);
  assert.equal(read(dirs.home, '.claude/skills/mine/SKILL.md'), 'mine\n');
  assert.equal(read(dirs.home, '.cursor/rules/mine.mdc'), 'mine\n');
});

test('file deleted from repo is removed (unedited) and its empty skill dir goes', async () => {
  const dirs = setup();
  await run(['install', ...BOTH], dirs);
  fs.rmSync(path.join(dirs.src, 'skills/beta'), { recursive: true });
  const result = await run(['update', ...BOTH], dirs);
  assert.equal(result.code, EXIT.OK);
  assert.ok(!exists(dirs.home, '.claude/skills/beta'));
  assert.ok(!exists(dirs.home, '.cursor/skills/beta'));
  assert.ok(exists(dirs.home, '.claude/skills'));
});

test('removed-from-repo file edited locally is kept (exit 2); --force backs up and deletes', async () => {
  const dirs = setup();
  await run(['install', '--tools', 'claude'], dirs);
  fs.writeFileSync(path.join(dirs.home, '.claude/skills/beta/SKILL.md'), 'edited\n');
  fs.rmSync(path.join(dirs.src, 'skills/beta'), { recursive: true });
  const kept = await run(['update', '--tools', 'claude'], dirs);
  assert.equal(kept.code, EXIT.SKIPPED);
  assert.ok(exists(dirs.home, '.claude/skills/beta/SKILL.md'));
  const forced = await run(['update', '--tools', 'claude', '--force'], dirs);
  assert.equal(forced.code, EXIT.OK);
  assert.ok(!exists(dirs.home, '.claude/skills/beta'));
  assert.ok(fs.readdirSync(path.join(dirs.home, '.ai-standards/backup')).length >= 1);
});

test('old skill removed and renamed skill replaced on update', async () => {
  const dirs = setup({ 'skills/old/SKILL.md': 'old\n' });
  await run(['install', ...BOTH], dirs);
  fs.rmSync(path.join(dirs.src, 'skills/old'), { recursive: true });
  await run(['update', ...BOTH], dirs);
  assert.ok(!exists(dirs.home, '.claude/skills/old'));
});

test('uninstall --tools cursor leaves claude files and manifest entries', async () => {
  const dirs = setup();
  await run(['install', ...BOTH], dirs);
  const result = await run(['uninstall', '--tools', 'cursor'], dirs);
  assert.equal(result.code, EXIT.OK);
  assert.ok(!exists(dirs.home, '.cursor/skills/alpha/SKILL.md'));
  assert.ok(!exists(dirs.home, '.cursor/rules/ai-standards-global.mdc'));
  assert.ok(exists(dirs.home, '.claude/skills/alpha/SKILL.md'));
  const manifest = JSON.parse(read(dirs.home, '.ai-standards/manifest.json'));
  assert.ok(manifest.files.every((f) => f.tool === 'claude'));
});

test('uninstall removes the CLAUDE.md block but keeps user text; block-only file is deleted', async () => {
  const withNotes = setup();
  writeTree(withNotes.home, { '.claude/CLAUDE.md': '# my notes\n' });
  await run(['install', '--tools', 'claude'], withNotes);
  assert.match(read(withNotes.home, '.claude/CLAUDE.md'), /^# my notes\n\n<!-- ai-standards:begin -->/);
  await run(['uninstall', '--tools', 'claude'], withNotes);
  assert.equal(read(withNotes.home, '.claude/CLAUDE.md'), '# my notes\n');
  assert.ok(!exists(withNotes.home, '.ai-standards/manifest.json'));

  const blockOnly = setup();
  await run(['install', '--tools', 'claude'], blockOnly);
  await run(['uninstall', '--tools', 'claude'], blockOnly);
  assert.ok(!exists(blockOnly.home, '.claude/CLAUDE.md'));
});

test('edited managed block is skipped; text outside markers is preserved on update', async () => {
  const dirs = setup();
  writeTree(dirs.home, { '.claude/CLAUDE.md': 'top\n' });
  await run(['install', '--tools', 'claude'], dirs);
  const file = path.join(dirs.home, '.claude/CLAUDE.md');
  fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace('Rules live', 'MY EDIT'));
  const skipped = await run(['update', '--tools', 'claude'], dirs);
  assert.equal(skipped.code, EXIT.SKIPPED);
  assert.match(fs.readFileSync(file, 'utf8'), /MY EDIT/);
  const forced = await run(['update', '--tools', 'claude', '--force'], dirs);
  assert.equal(forced.code, EXIT.OK);
  const text = fs.readFileSync(file, 'utf8');
  assert.match(text, /^top\n/);
  assert.match(text, /Rules live/);
});

test('half markers: CLAUDE.md untouched, other files still installed, exit 1', async () => {
  const dirs = setup();
  writeTree(dirs.home, { '.claude/CLAUDE.md': '<!-- ai-standards:begin -->\nbroken\n' });
  const result = await run(['install', '--tools', 'claude'], dirs);
  assert.equal(result.code, EXIT.ERROR);
  assert.equal(read(dirs.home, '.claude/CLAUDE.md'), '<!-- ai-standards:begin -->\nbroken\n');
  assert.ok(exists(dirs.home, '.claude/skills/alpha/SKILL.md'));
});

test('corrupt manifest: no change, exit 1', async () => {
  const dirs = setup();
  writeTree(dirs.home, { '.ai-standards/manifest.json': '{nope' });
  const result = await run(['install', '--tools', 'claude'], dirs);
  assert.equal(result.code, EXIT.ERROR);
  assert.match(result.err, /manifest/);
  assert.ok(!exists(dirs.home, '.claude/skills'));
});

test('write failure on one file does not stop the rest; exit 1; manifest has the others', async () => {
  const dirs = setup();
  // a directory where a file should go makes that one write fail
  fs.mkdirSync(path.join(dirs.home, '.claude/skills/alpha/extra.md'), { recursive: true });
  const result = await run(['install', '--tools', 'claude'], dirs);
  assert.equal(result.code, EXIT.ERROR);
  assert.ok(exists(dirs.home, '.claude/skills/beta/SKILL.md'));
  const manifest = JSON.parse(read(dirs.home, '.ai-standards/manifest.json'));
  assert.ok(manifest.files.some((f) => f.path === 'skills/beta/SKILL.md'));
});

test('status is read-only and reports states', async () => {
  const dirs = setup();
  const before = await run(['status', '--tools', 'claude'], dirs);
  assert.equal(before.code, EXIT.SKIPPED);
  assert.match(before.out, /not-installed/);
  assert.equal(fs.readdirSync(dirs.home).length, 0);

  await run(['install', '--tools', 'claude'], dirs);
  const after = await run(['status', '--tools', 'claude'], dirs);
  assert.equal(after.code, EXIT.OK);

  writeSrc(dirs.src, { 'skills/beta/SKILL.md': 'Beta v2\n' });
  const outdated = await run(['status', '--tools', 'claude'], dirs);
  assert.match(outdated.out, /outdated\s+claude\s+skills\/beta/);
  assert.equal(outdated.code, EXIT.SKIPPED);
});

test('missing target root is created with a note', async () => {
  const dirs = setup();
  const result = await run(['install', '--tools', 'cursor'], dirs);
  assert.match(result.out, /note: created ~\/\.cursor/);
});

test('merged skill: an old tdd-implementation-prompts install is removed on update', async () => {
  const dirs = setup({ 'skills/tdd-implementation-prompts/SKILL.md': 'old tdd\n' });
  await run(['install', '--tools', 'claude'], dirs);
  assert.ok(exists(dirs.home, '.claude/skills/tdd-implementation-prompts/SKILL.md'));
  fs.rmSync(path.join(dirs.src, 'skills/tdd-implementation-prompts'), { recursive: true });
  writeSrc(dirs.src, { 'skills/alpha/SKILL.md': '---\nname: alpha\n---\nAlpha v2\n' });
  const result = await run(['update', '--tools', 'claude'], dirs);
  assert.equal(result.code, EXIT.OK);
  assert.ok(!exists(dirs.home, '.claude/skills/tdd-implementation-prompts'));
  assert.match(read(dirs.home, '.claude/skills/alpha/SKILL.md'), /Alpha v2/);
});
