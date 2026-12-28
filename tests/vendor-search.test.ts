import assert from 'node:assert/strict';
import { test } from 'node:test';
import { MAX_LENGTH, PARTS, READY, searchString } from '../src/lib/vendor-search.ts';

const all = Object.values(PARTS).flat();

test('each pattern finds its own line', () => {
  for (const { pattern, example } of all) assert.match(example, new RegExp(pattern, 'i'), pattern);
});
test('no pattern finds the line of another box', () => {
  for (const { id, pattern } of all) for (const other of all) {
    if (other.id !== id) assert.doesNotMatch(other.example, new RegExp(pattern, 'i'), `${id} also finds ${other.id}`);
  }
});
test('strings join the ticked boxes', () => {
  assert.equal(searchString(['move', 'life'], false), '"movement speed|to maximum life"');
  assert.equal(searchString(['move', 'life'], true, false), '"!corr" "movement speed" "to maximum life"');
  assert.equal(searchString([], false, false), '');
});
test('finished strings fit the box', () => assert.ok(READY.every(({ text }) => text.length <= MAX_LENGTH)));
