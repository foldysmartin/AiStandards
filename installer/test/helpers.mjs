import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { main } from '../main.mjs';

export const tempDir = (label) => fs.mkdtempSync(path.join(os.tmpdir(), `ai-std-${label}-`));

export function writeTree(root, files) {
  Object.entries(files).forEach(([rel, content]) => {
    const file = path.join(root, rel);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, content);
  });
  return root;
}

export const BASE_SRC = {
  'skills/alpha/SKILL.md': '---\nname: alpha\n---\nAlpha v1\n',
  'skills/alpha/extra.md': 'extra v1\n',
  'skills/beta/SKILL.md': '---\nname: beta\n---\nBeta v1\n',
  'rules/csharp-demo.md': '---\nname: csharp-demo\n---\nDemo rule\n',
  'rules/sql-demo.md': '---\nname: sql-demo\n---\nSql rule\n',
  'global/instructions.md': 'Rules live in `{{RULES_DIR}}` as `x{{RULES_EXT}}`.\n',
};

export function makeSrc(overrides = {}) {
  const src = tempDir('src');
  const files = { ...BASE_SRC, ...overrides };
  writeTree(src, Object.fromEntries(Object.entries(files).filter(([, v]) => v !== null)));
  return src;
}

export function run(argv, { src, home, tty = false, answer = '' }) {
  const out = [];
  const err = [];
  const io = {
    env: { AI_STANDARDS_SRC: src, AI_STANDARDS_HOME: home },
    out: (line) => out.push(line),
    err: (line) => err.push(line),
    isTTY: tty,
    prompt: async () => answer,
  };
  return main(argv, io).then((code) => ({ code, out: out.join('\n'), err: err.join('\n') }));
}

export const read = (home, rel) => fs.readFileSync(path.join(home, rel), 'utf8');
export const exists = (home, rel) => fs.existsSync(path.join(home, rel));
