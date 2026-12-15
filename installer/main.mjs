// ai-standards installer. Built-in Node modules only.
// Roots come from env so tests can point at temp dirs:
//   AI_STANDARDS_SRC  (default /src)   the repo, read-only
//   AI_STANDARDS_HOME (default /home)  holds .claude, .cursor, .ai-standards
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import readline from 'node:readline';
import { pathToFileURL } from 'node:url';

export const EXIT = { OK: 0, ERROR: 1, SKIPPED: 2 };

const BEGIN_MARKER = '<!-- ai-standards:begin -->';
const END_MARKER = '<!-- ai-standards:end -->';
const MANIFEST_DIR = '.ai-standards';
const MANIFEST_FILE = 'manifest.json';
const MANIFEST_VERSION = 1;
const BLOCK_PATH = 'CLAUDE.md';
const CURSOR_GLOBAL_PATH = 'rules/ai-standards-global.mdc';

const TOOLS = {
  claude: { root: '.claude', ruleExt: '.md', rulesDir: '~/.claude/rules/' },
  cursor: { root: '.cursor', ruleExt: '.mdc', rulesDir: '~/.cursor/rules/' },
};

export const USAGE = `ai-standards <command> --tools <claude|cursor|claude,cursor> [options]

Commands
  install     write skills, rules and global instructions for the chosen tools
  update      same reconcile as install (idempotent)
  uninstall   remove what the manifest says was installed for the chosen tools
  status      list each file as: current | outdated | edited | missing | not-installed

Options
  --tools     required on every command; prompts if omitted in a terminal
  --force     overwrite or remove files edited locally (old copy is backed up first)
  --help

Exit codes: 0 ok, 1 error, 2 finished but some files were skipped
            (status: 2 when anything is not "current")`;

export class UsageError extends Error {}
export class SourceError extends Error {}
export class ManifestError extends Error {}
export class BlockError extends Error {}

// ---------- small helpers ----------

export const sha256 = (text) => crypto.createHash('sha256').update(text).digest('hex');

const normaliseText = (text) => text.replace(/^﻿/, '').replace(/\r\n/g, '\n');

const toPosix = (p) => p.split(path.sep).join('/');

const timestamp = (now = new Date()) =>
  now.toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');

export function getRoots(env = process.env) {
  return {
    src: env.AI_STANDARDS_SRC || '/src',
    home: env.AI_STANDARDS_HOME || '/home',
  };
}

export function resolveInside(home, root, relPath) {
  const base = path.resolve(home, root);
  const target = path.resolve(base, relPath);
  if (!target.startsWith(base + path.sep)) {
    throw new SourceError(`path escapes ${root}: ${relPath}`);
  }
  return target;
}

function listFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) =>
      entry.isDirectory()
        ? listFiles(path.join(dir, entry.name)).map((f) => `${entry.name}/${f}`)
        : [entry.name],
    )
    .sort();
}

const readSource = (file) => normaliseText(fs.readFileSync(file, 'utf8'));

// ---------- arguments ----------

const COMMAND_NAMES = ['install', 'update', 'uninstall', 'status'];

export function parseTools(value) {
  const names = value.split(',').map((n) => n.trim()).filter(Boolean);
  const unknown = names.filter((n) => !(n in TOOLS));
  if (names.length === 0 || unknown.length > 0) {
    throw new UsageError(`unknown tool: ${unknown.join(',') || value} (use claude, cursor or both)`);
  }
  return [...new Set(names)];
}

export function parseArgs(argv) {
  const parsed = { command: null, tools: null, force: false, help: false };
  const args = [...argv];
  while (args.length > 0) {
    const arg = args.shift();
    if (arg === '--help' || arg === '-h') parsed.help = true;
    else if (arg === '--force') parsed.force = true;
    else if (arg === '--tools') {
      if (args.length === 0) throw new UsageError('--tools needs a value');
      parsed.tools = parseTools(args.shift());
    } else if (arg.startsWith('--tools=')) parsed.tools = parseTools(arg.slice('--tools='.length));
    else if (arg.startsWith('-')) throw new UsageError(`unknown option: ${arg}`);
    else if (parsed.command === null) {
      if (!COMMAND_NAMES.includes(arg)) throw new UsageError(`unknown command: ${arg}`);
      parsed.command = arg;
    } else throw new UsageError(`unexpected argument: ${arg}`);
  }
  return parsed;
}

const PROMPT_CHOICES = { 1: ['claude'], 2: ['cursor'], 3: ['claude', 'cursor'] };

async function resolveTools(parsed, io) {
  if (parsed.tools) return parsed.tools;
  if (!io.isTTY) throw new UsageError('--tools is required (claude, cursor or claude,cursor)');
  const answer = (await io.prompt('Tools: 1) claude  2) cursor  3) both > ')).trim();
  return PROMPT_CHOICES[answer] ?? parseTools(answer);
}

// ---------- desired set ----------

function renderGlobal(template, tool) {
  const { rulesDir, ruleExt } = TOOLS[tool];
  return template.replaceAll('{{RULES_DIR}}', rulesDir).replaceAll('{{RULES_EXT}}', ruleExt);
}

function globalEntry(tool, template) {
  const rendered = renderGlobal(template, tool);
  if (tool === 'claude') {
    return { tool, kind: 'block', path: BLOCK_PATH, content: rendered.replace(/\n+$/, '') };
  }
  const frontmatter = '---\ndescription: ai-standards global instructions\nalwaysApply: true\n---\n\n';
  return { tool, kind: 'file', path: CURSOR_GLOBAL_PATH, content: frontmatter + rendered };
}

function requireNonEmpty(label, list) {
  if (list.length === 0) throw new SourceError(`${label} is missing or empty in the repo checkout`);
}

export function buildDesiredSet(src, tools) {
  const skillFiles = listFiles(path.join(src, 'skills'));
  const ruleFiles = listFiles(path.join(src, 'rules')).filter((f) => f.endsWith('.md'));
  const globalFile = path.join(src, 'global', 'instructions.md');
  requireNonEmpty('skills/', skillFiles);
  requireNonEmpty('rules/', ruleFiles);
  requireNonEmpty('global/instructions.md', fs.existsSync(globalFile) ? [globalFile] : []);

  const skills = skillFiles.map((f) => ({ rel: `skills/${f}`, content: readSource(path.join(src, 'skills', f)) }));
  const rules = ruleFiles.map((f) => ({ name: f, content: readSource(path.join(src, 'rules', f)) }));
  const template = readSource(globalFile);

  return tools.flatMap((tool) => [
    ...skills.map((s) => ({ tool, kind: 'file', path: s.rel, content: s.content })),
    ...rules.map((r) => ({
      tool,
      kind: 'file',
      path: `rules/${r.name.slice(0, -'.md'.length)}${TOOLS[tool].ruleExt}`,
      content: r.content,
    })),
    globalEntry(tool, template),
  ]).map((entry) => ({ ...entry, root: TOOLS[entry.tool].root }));
}

// ---------- managed block ----------

function locateBlock(text) {
  const begin = text.indexOf(BEGIN_MARKER);
  const end = text.indexOf(END_MARKER);
  if (begin === -1 && end === -1) return null;
  if (begin === -1 || end === -1) throw new BlockError('only one ai-standards marker found in CLAUDE.md');
  if (end < begin) throw new BlockError('ai-standards markers are in the wrong order in CLAUDE.md');
  const newline = text.indexOf('\n', begin);
  const innerStart = newline === -1 || newline > end ? end : newline + 1;
  const eol = text[begin + BEGIN_MARKER.length] === '\r' ? '\r\n' : '\n';
  return { begin, innerStart, end, eol };
}

export function extractBlock(text) {
  const located = locateBlock(text);
  if (located === null) return null;
  return normaliseText(text.slice(located.innerStart, located.end)).replace(/\n$/, '');
}

export function writeBlock(text, body) {
  const bodyOf = (eol) => body.split('\n').join(eol);
  if (text === null || text === '') return `${BEGIN_MARKER}\n${body}\n${END_MARKER}\n`;
  const located = locateBlock(text);
  if (located === null) {
    const eol = text.includes('\r\n') ? '\r\n' : '\n';
    const lead = text.endsWith('\n') ? eol : eol + eol;
    return `${text}${lead}${BEGIN_MARKER}${eol}${bodyOf(eol)}${eol}${END_MARKER}${eol}`;
  }
  return text.slice(0, located.innerStart) + bodyOf(located.eol) + located.eol + text.slice(located.end);
}

export function removeBlock(text) {
  const located = locateBlock(text);
  if (located === null) return text;
  const afterEnd = text.indexOf('\n', located.end);
  const blockEnd = afterEnd === -1 ? text.length : afterEnd + 1;
  const before = text.slice(0, located.begin);
  const after = text.slice(blockEnd);
  const eol = located.eol;
  if (before.endsWith(eol + eol)) return before.slice(0, -eol.length) + after;
  if (before === '' && after.startsWith(eol)) return after.slice(eol.length);
  return before + after;
}

// ---------- manifest ----------

const manifestPath = (home) => path.join(home, MANIFEST_DIR, MANIFEST_FILE);
const entryKey = (entry) => `${entry.tool}:${entry.path}`;

export function loadManifest(home) {
  const file = manifestPath(home);
  if (!fs.existsSync(file)) return { version: MANIFEST_VERSION, files: [] };
  try {
    const parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!Array.isArray(parsed.files)) throw new Error('files is not an array');
    return parsed;
  } catch (error) {
    throw new ManifestError(
      `cannot read ${file}: ${error.message}. Move it aside to start fresh (every file will then count as not installed by ai-standards).`,
    );
  }
}

export function saveManifest(home, manifest) {
  const file = manifestPath(home);
  const files = [...manifest.files].sort((a, b) => entryKey(a).localeCompare(entryKey(b)));
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const temp = `${file}.tmp`;
  fs.writeFileSync(temp, JSON.stringify({ version: MANIFEST_VERSION, files }, null, 2) + '\n');
  fs.renameSync(temp, file);
}

function removeManifestFile(home) {
  fs.rmSync(manifestPath(home), { force: true });
}

// ---------- classification and planning (pure) ----------

export function classify({ desired, tracked, current }) {
  const wanted = sha256(desired);
  if (current === null) return tracked ? 'missing' : 'not-installed';
  const actual = sha256(current);
  if (!tracked) return actual === wanted ? 'untracked-same' : 'untracked-different';
  if (actual === tracked) return tracked === wanted ? 'current' : 'outdated';
  return actual === wanted ? 'edited-same' : 'edited';
}

const WRITE_ACTIONS = {
  'not-installed': 'create',
  missing: 'create',
  outdated: 'overwrite',
  'untracked-same': 'adopt',
  'edited-same': 'adopt',
  current: 'none',
};

export function plan(state, { force }) {
  if (state in WRITE_ACTIONS) return WRITE_ACTIONS[state];
  return force ? 'overwrite-backup' : 'skip';
}

export function planRemoval({ tracked, current }, { force }) {
  if (current === null) return 'drop-entry';
  if (sha256(current) === tracked) return 'delete';
  return force ? 'delete-backup' : 'keep';
}

// ---------- file operations ----------

function readCurrent(home, entry) {
  const file = resolveInside(home, entry.root, entry.path);
  if (!fs.existsSync(file)) return null;
  const text = fs.readFileSync(file, 'utf8');
  return entry.kind === 'block' ? extractBlock(text) : text;
}

function backupFile(ctx, entry) {
  const source = resolveInside(ctx.home, entry.root, entry.path);
  if (!fs.existsSync(source)) return;
  const target = path.join(ctx.home, MANIFEST_DIR, 'backup', ctx.timestamp, entry.tool, entry.path);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(source, target);
  ctx.report('backed-up', entry, path.relative(ctx.home, target).split(path.sep).join('/'));
}

function writeEntry(home, entry) {
  const file = resolveInside(home, entry.root, entry.path);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  if (entry.kind === 'block') {
    const existing = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
    fs.writeFileSync(file, writeBlock(existing, entry.content));
  } else {
    fs.writeFileSync(file, entry.content);
  }
}

function pruneEmptyDirs(home, entry) {
  const base = path.resolve(home, entry.root);
  const stopAt = path.join(base, entry.path.split('/')[0]);
  let dir = path.dirname(resolveInside(home, entry.root, entry.path));
  while (dir !== stopAt && dir.startsWith(base + path.sep) && fs.readdirSync(dir).length === 0) {
    fs.rmdirSync(dir);
    dir = path.dirname(dir);
  }
}

function deleteEntry(home, entry) {
  const file = resolveInside(home, entry.root, entry.path);
  if (entry.kind === 'block') {
    const remaining = removeBlock(fs.readFileSync(file, 'utf8'));
    if (remaining.trim() === '') fs.rmSync(file);
    else fs.writeFileSync(file, remaining);
    return;
  }
  fs.rmSync(file);
  pruneEmptyDirs(home, entry);
}

// ---------- reporting ----------

const LABELS = {
  created: 'created',
  updated: 'updated',
  adopted: 'unchanged (adopted)',
  unchanged: 'unchanged',
  'skipped-edited': 'skipped (edited locally)',
  'skipped-untracked': 'skipped (not installed by ai-standards)',
  removed: 'removed',
  kept: 'kept (edited locally)',
  'backed-up': 'backed up ->',
  error: 'error',
};
const SKIP_STATUSES = ['skipped-edited', 'skipped-untracked', 'kept'];
const SUMMARY_ORDER = ['created', 'updated', 'adopted', 'unchanged', 'removed', 'skipped-edited', 'skipped-untracked', 'kept', 'error'];

function makeReporter(io) {
  const counts = {};
  const report = (status, entry, detail = '') => {
    if (status !== 'backed-up') counts[status] = (counts[status] ?? 0) + 1;
    const suffix = detail ? ` ${detail}` : '';
    (status === 'error' ? io.err : io.out)(`${LABELS[status].padEnd(40)} ${entry.tool.padEnd(6)} ${entry.path}${suffix}`);
  };
  const exitCode = () => {
    if (counts.error) return EXIT.ERROR;
    return SKIP_STATUSES.some((s) => counts[s]) ? EXIT.SKIPPED : EXIT.OK;
  };
  const summary = () => {
    const parts = SUMMARY_ORDER.filter((s) => counts[s]).map((s) => `${counts[s]} ${LABELS[s]}`);
    io.out(parts.length ? `\n${parts.join(', ')}` : '\nnothing to do');
    if (SKIP_STATUSES.some((s) => counts[s])) io.out('run with --force to overwrite or remove skipped files (old copies are backed up)');
  };
  return { report, exitCode, summary };
}

// ---------- commands ----------

const ACTION_OUTCOME = {
  create: 'created',
  overwrite: 'updated',
  'overwrite-backup': 'updated',
  adopt: 'adopted',
  none: 'unchanged',
};

function skipStatus(state) {
  return state === 'edited' ? 'skipped-edited' : 'skipped-untracked';
}

function ensureRoots(ctx, tools) {
  tools.forEach((tool) => {
    const dir = path.join(ctx.home, TOOLS[tool].root);
    if (fs.existsSync(dir)) return;
    fs.mkdirSync(dir, { recursive: true });
    ctx.io.out(`note: created ~/${TOOLS[tool].root}`);
  });
}

function installEntry(ctx, manifestByKey, entry) {
  const tracked = manifestByKey.get(entryKey(entry))?.sha256;
  const state = classify({ desired: entry.content, tracked, current: readCurrent(ctx.home, entry) });
  const action = plan(state, ctx.options);
  if (action === 'skip') return ctx.report(skipStatus(state), entry);
  if (action === 'overwrite-backup') backupFile(ctx, entry);
  if (!['none', 'adopt'].includes(action)) writeEntry(ctx.home, entry);
  manifestByKey.set(entryKey(entry), {
    tool: entry.tool,
    root: entry.root,
    path: entry.path,
    kind: entry.kind,
    sha256: sha256(entry.content),
  });
  return ctx.report(ACTION_OUTCOME[action], entry);
}

function removeEntry(ctx, manifestByKey, tracked) {
  const decision = planRemoval({ tracked: tracked.sha256, current: readCurrent(ctx.home, tracked) }, ctx.options);
  if (decision === 'keep') return ctx.report('kept', tracked);
  if (decision === 'delete-backup') backupFile(ctx, tracked);
  if (decision !== 'drop-entry') deleteEntry(ctx.home, tracked);
  manifestByKey.delete(entryKey(tracked));
  return ctx.report('removed', tracked);
}

// Per-file errors are reported and do not stop the run (spec section 8), hence the loop with try/catch.
function applyAll(ctx, items, apply) {
  items.forEach((item) => {
    try {
      apply(item);
    } catch (error) {
      ctx.report('error', item, `: ${error.message}`);
    }
  });
}

function makeContext(io, parsed, tools, reporter) {
  const { home } = getRoots(io.env);
  return { home, io, tools, timestamp: timestamp(), options: { force: parsed.force }, report: reporter.report };
}

async function runInstall(parsed, tools, io) {
  const { src } = getRoots(io.env);
  const reporter = makeReporter(io);
  const ctx = makeContext(io, parsed, tools, reporter);
  const desired = buildDesiredSet(src, tools);
  const manifest = loadManifest(ctx.home);
  const manifestByKey = new Map(manifest.files.map((f) => [entryKey(f), f]));
  ensureRoots(ctx, tools);

  applyAll(ctx, desired, (entry) => installEntry(ctx, manifestByKey, entry));

  const wanted = new Set(desired.map(entryKey));
  const stale = manifest.files.filter((f) => tools.includes(f.tool) && !wanted.has(entryKey(f)));
  applyAll(ctx, stale, (entry) => removeEntry(ctx, manifestByKey, entry));

  saveManifest(ctx.home, { files: [...manifestByKey.values()] });
  reporter.summary();
  return reporter.exitCode();
}

async function runUninstall(parsed, tools, io) {
  const reporter = makeReporter(io);
  const ctx = makeContext(io, parsed, tools, reporter);
  const manifest = loadManifest(ctx.home);
  const manifestByKey = new Map(manifest.files.map((f) => [entryKey(f), f]));
  const targets = manifest.files.filter((f) => tools.includes(f.tool));

  applyAll(ctx, targets, (entry) => removeEntry(ctx, manifestByKey, entry));

  if (manifestByKey.size === 0) removeManifestFile(ctx.home);
  else saveManifest(ctx.home, { files: [...manifestByKey.values()] });
  reporter.summary();
  return reporter.exitCode();
}

const STATUS_LABEL = { 'edited-same': 'current', 'untracked-same': 'untracked-same' };

async function runStatus(parsed, tools, io) {
  const { src, home } = getRoots(io.env);
  const desired = buildDesiredSet(src, tools);
  const manifest = loadManifest(home);
  const manifestByKey = new Map(manifest.files.map((f) => [entryKey(f), f]));
  let notCurrent = 0;
  let failed = 0;
  const line = (state, entry) => io.out(`${state.padEnd(20)} ${entry.tool.padEnd(6)} ${entry.path}`);

  desired.forEach((entry) => {
    try {
      const tracked = manifestByKey.get(entryKey(entry))?.sha256;
      const state = classify({ desired: entry.content, tracked, current: readCurrent(home, entry) });
      const label = STATUS_LABEL[state] ?? state;
      if (label !== 'current') notCurrent += 1;
      line(label, entry);
    } catch (error) {
      failed += 1;
      io.err(`error: ${entry.tool} ${entry.path}: ${error.message}`);
    }
  });

  const wanted = new Set(desired.map(entryKey));
  manifest.files
    .filter((f) => tools.includes(f.tool) && !wanted.has(entryKey(f)))
    .forEach((entry) => {
      notCurrent += 1;
      line('stale', entry);
    });

  io.out(`\n${desired.length} files checked, ${notCurrent} not current`);
  if (failed) return EXIT.ERROR;
  return notCurrent ? EXIT.SKIPPED : EXIT.OK;
}

const COMMANDS = { install: runInstall, update: runInstall, uninstall: runUninstall, status: runStatus };

// ---------- entry point ----------

export function defaultIo() {
  return {
    env: process.env,
    out: (line) => console.log(line),
    err: (line) => console.error(line),
    isTTY: Boolean(process.stdin.isTTY),
    prompt: (question) =>
      new Promise((resolve) => {
        const rl = readline.createInterface({ input: process.stdin, output: process.stderr });
        rl.question(question, (answer) => {
          rl.close();
          resolve(answer);
        });
      }),
  };
}

export async function main(argv, io = defaultIo()) {
  try {
    const parsed = parseArgs(argv);
    if (parsed.help || parsed.command === null) {
      io.out(USAGE);
      return EXIT.OK;
    }
    const tools = await resolveTools(parsed, io);
    return await COMMANDS[parsed.command](parsed, tools, io);
  } catch (error) {
    if (error instanceof UsageError) {
      io.err(`error: ${error.message}\n\n${USAGE}`);
    } else if ([SourceError, ManifestError, BlockError].some((type) => error instanceof type)) {
      io.err(`error: ${error.message}`);
    } else {
      io.err(`error: unexpected: ${error.message}`);
    }
    return EXIT.ERROR;
  }
}

const isDirectRun = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isDirectRun) {
  main(process.argv.slice(2)).then((code) => {
    process.exitCode = code;
  });
}
