import test from 'node:test';
import assert from 'node:assert/strict';
import { parseArgs, UsageError, EXIT } from '../main.mjs';
import { makeSrc, tempDir, run } from './helpers.mjs';

test('parses command, tools and force', () => {
  assert.deepEqual(parseArgs(['install', '--tools', 'claude,cursor', '--force']), {
    command: 'install',
    tools: ['claude', 'cursor'],
    force: true,
    help: false,
  });
});

test('accepts --tools=value and deduplicates', () => {
  assert.deepEqual(parseArgs(['status', '--tools=cursor,cursor']).tools, ['cursor']);
});

test('rejects bad tool, unknown command, unknown flag, extra argument', () => {
  assert.throws(() => parseArgs(['install', '--tools', 'vim']), UsageError);
  assert.throws(() => parseArgs(['frobnicate']), UsageError);
  assert.throws(() => parseArgs(['install', '--nope']), UsageError);
  assert.throws(() => parseArgs(['install', 'status']), UsageError);
  assert.throws(() => parseArgs(['install', '--tools']), UsageError);
});

test('no arguments and --help print usage and exit 0', async () => {
  const dirs = { src: makeSrc(), home: tempDir('home') };
  const bare = await run([], dirs);
  const help = await run(['install', '--help'], dirs);
  assert.equal(bare.code, EXIT.OK);
  assert.equal(help.code, EXIT.OK);
  assert.match(bare.out, /Exit codes/);
});

test('missing --tools without a TTY is an error', async () => {
  const result = await run(['status'], { src: makeSrc(), home: tempDir('home') });
  assert.equal(result.code, EXIT.ERROR);
  assert.match(result.err, /--tools is required/);
});

test('missing --tools with a TTY prompts', async () => {
  const result = await run(['status'], { src: makeSrc(), home: tempDir('home'), tty: true, answer: '2' });
  assert.match(result.out, /cursor/);
  assert.doesNotMatch(result.out, /claude /);
});
