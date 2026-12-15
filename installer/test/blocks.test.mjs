import test from 'node:test';
import assert from 'node:assert/strict';
import { writeBlock, removeBlock, extractBlock, BlockError } from '../main.mjs';

const B = '<!-- ai-standards:begin -->';
const E = '<!-- ai-standards:end -->';

test('writeBlock creates a file body when there is none', () => {
  assert.equal(writeBlock(null, 'a\nb'), `${B}\na\nb\n${E}\n`);
});

test('appends to a file without markers, then removal restores it (LF)', () => {
  const original = 'my notes\n';
  const written = writeBlock(original, 'a');
  assert.equal(written, `my notes\n\n${B}\na\n${E}\n`);
  assert.equal(removeBlock(written), original);
});

test('appends with CRLF when the file uses CRLF, then removal restores it', () => {
  const original = 'my notes\r\n';
  const written = writeBlock(original, 'a\nb');
  assert.equal(written, `my notes\r\n\r\n${B}\r\na\r\nb\r\n${E}\r\n`);
  assert.equal(removeBlock(written), original);
});

test('replaces only the text between markers', () => {
  const text = `above\n\n${B}\nold\n${E}\n\nbelow\n`;
  assert.equal(writeBlock(text, 'new1\nnew2'), `above\n\n${B}\nnew1\nnew2\n${E}\n\nbelow\n`);
});

test('extractBlock returns the body or null', () => {
  assert.equal(extractBlock(`x\n${B}\na\nb\n${E}\n`), 'a\nb');
  assert.equal(extractBlock(`${B}\r\na\r\n${E}\r\n`), 'a');
  assert.equal(extractBlock('nothing here'), null);
});

test('a block-only file becomes empty after removal', () => {
  assert.equal(removeBlock(writeBlock(null, 'a')).trim(), '');
});

test('half markers or wrong order throw BlockError', () => {
  assert.throws(() => extractBlock(`${B}\nx\n`), BlockError);
  assert.throws(() => writeBlock(`x\n${E}\n`, 'a'), BlockError);
  assert.throws(() => extractBlock(`${E}\n${B}\n`), BlockError);
});
