import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const SRC = process.env.AI_STANDARDS_SRC || '/src';
const present = fs.existsSync(path.join(SRC, 'skills'));
const opts = { skip: present ? false : 'repo not mounted at AI_STANDARDS_SRC' };

function frontmatter(text) {
  const match = /^---\n([\s\S]*?)\n---/.exec(text.replace(/\r\n/g, '\n'));
  if (!match) return null;
  return Object.fromEntries(
    match[1]
      .split('\n')
      .map((line) => /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line))
      .filter(Boolean)
      .map(([, key, value]) => [key, value.replace(/^["']|["']$/g, '')]),
  );
}

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)],
  );

test('every rule has name, description, globs; name matches filename', opts, () => {
  const dir = path.join(SRC, 'rules');
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md'));
  assert.ok(files.length > 0);
  files.forEach((file) => {
    const meta = frontmatter(fs.readFileSync(path.join(dir, file), 'utf8'));
    assert.ok(meta, `${file}: frontmatter`);
    assert.equal(meta.name, file.replace(/\.md$/, ''), `${file}: name`);
    assert.ok(meta.description, `${file}: description`);
    assert.ok(meta.globs, `${file}: globs`);
  });
});

test('every skill has SKILL.md whose name equals its folder', opts, () => {
  const dir = path.join(SRC, 'skills');
  fs.readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .forEach((e) => {
      const file = path.join(dir, e.name, 'SKILL.md');
      assert.ok(fs.existsSync(file), `${e.name}: SKILL.md`);
      assert.equal(frontmatter(fs.readFileSync(file, 'utf8'))?.name, e.name);
    });
});

test('no two paths differ only by case', opts, () => {
  const all = [...walk(path.join(SRC, 'skills')), ...walk(path.join(SRC, 'rules'))].map((p) => path.relative(SRC, p));
  assert.equal(new Set(all.map((p) => p.toLowerCase())).size, all.length);
});

test('global instructions use both placeholders', opts, () => {
  const text = fs.readFileSync(path.join(SRC, 'global', 'instructions.md'), 'utf8');
  assert.ok(text.includes('{{RULES_DIR}}'));
  assert.ok(text.includes('{{RULES_EXT}}'));
});

test('every .json file under skills/ and setup/ parses', opts, () => {
  const invalid = ['skills', 'setup']
    .flatMap((dir) => walk(path.join(SRC, dir)))
    .filter((f) => f.endsWith('.json'))
    .filter((f) => {
      try {
        JSON.parse(fs.readFileSync(f, 'utf8'));
        return false;
      } catch {
        return true;
      }
    })
    .map((f) => path.relative(SRC, f));
  assert.deepEqual(invalid, []);
});

test('skills carry no project-specific names or hardcoded origin/main', opts, () => {
  const offenders = walk(path.join(SRC, 'skills')).filter((f) =>
    /GreenField|GFP-|origin\/main/.test(fs.readFileSync(f, 'utf8')),
  );
  assert.deepEqual(offenders, []);
});
