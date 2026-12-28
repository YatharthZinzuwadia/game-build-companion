import assert from 'node:assert/strict';
import { test } from 'node:test';
import { HITS, search } from '../src/lib/search.ts';

test('an exact name comes first', () => {
  assert.equal(search('Clearfell')[0].href, '/poe2/areas/clearfell');
  assert.equal(search('monk')[0].href, '/poe2/classes/monk');
  assert.equal(search('blackjaw')[0].kind, 'Reward');
});
test('apostrophes and capitals do not matter', () => {
  assert.equal(search('jiquanis machinarium')[0].href, '/poe2/areas/jiquanis-machinarium');
});
test('a gem opens in the guide you have open', () => {
  const shared = HITS.filter(({ kind }) => kind === 'Gem').find(({ name, build }) => HITS.some((x) => x.kind === 'Gem' && x.name === name && x.build !== build))!;
  const other = HITS.find((x) => x.kind === 'Gem' && x.name === shared.name && x.build !== shared.build)!;
  assert.equal(search(other.name, other.build).find(({ kind }) => kind === 'Gem')!.build, other.build);
});
test('nonsense finds nothing', () => assert.deepEqual(search('zzqx'), []));
