import assert from 'node:assert/strict';
import { test } from 'node:test';
import { FIRST_PROFILE, freeName, fromCode, openProfile, parseProfiles, toCode } from '../src/lib/profiles.ts';
import { EMPTY_PROGRESS, withCharacter } from '../src/lib/progress.ts';

const mine = withCharacter({ ...EMPTY_PROGRESS, build: 'duel' }, 'duel', { level: 24, checks: { a1a: 1, a1b: 1 } }, 5);

test('a backup code brings back the same progress, also inside a link', async () => {
  const code = await toCode(mine);
  assert.match(code, /^POE2-[\w-]+$/);
  assert.deepEqual(await fromCode(code), mine);
  assert.deepEqual(await fromCode(`https://example.com/progress#code=${code}`), mine);
});
test('text that is no code changes nothing', async () => {
  for (const text of ['', 'hello', 'POE2-', 'POE2-abcdef']) assert.equal(await fromCode(text), null);
});
test('opening a new profile keeps the old one, and going back restores it', () => {
  const co = openProfile(FIRST_PROFILE, mine, 'Co-op');
  assert.deepEqual(co.progress, EMPTY_PROGRESS);
  assert.deepEqual(co.profiles, { active: 'Co-op', others: { Main: mine } });
  const back = openProfile(co.profiles, EMPTY_PROGRESS, 'Main');
  assert.deepEqual(back.progress, mine);
  assert.deepEqual(Object.keys(back.profiles.others), ['Co-op']);
});
test('damaged profile data falls back to the first profile', () => {
  assert.deepEqual(parseProfiles(null), FIRST_PROFILE);
  assert.deepEqual(parseProfiles({ active: 'A', others: { B: 5, C: mine } }), { active: 'A', others: { C: mine } });
});
test('names stay unique', () => assert.equal(freeName({ active: 'Monk', others: { 'Monk 2': mine } }, 'monk'), 'monk 3'));
