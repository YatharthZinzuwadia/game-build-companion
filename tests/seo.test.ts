import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ACTS } from '../src/data/campaign.ts';
import { BUILDS } from '../src/data/builds/index.ts';
import { ACT_SLUGS, actBySlug, actHref } from '../src/lib/acts.ts';
import { AREA_LIST } from '../src/lib/areas.ts';
import { buildMetadata } from '../src/lib/build-metadata.ts';
import { actText, areaText, listUpTo } from '../src/lib/seo.ts';
import { TABS } from '../src/lib/tabs.ts';

test('act addresses lead back to their act', () => {
  assert.equal(actHref('act3'), '/poe2/campaign/act-3');
  assert.deepEqual(ACT_SLUGS.map((slug) => actBySlug(slug)), ACTS);
  assert.equal(actBySlug('act3'), undefined);
});

test('every page has its own title and a description that fits', () => {
  const pages = [...AREA_LIST.map(areaText), ...ACTS.map(actText), ...BUILDS.flatMap((b) => TABS.map((t) => buildMetadata(b.slug, t.id)))];
  assert.equal(new Set(pages.map(({ title }) => title)).size, pages.length);
  for (const { title, description } of pages) assert.ok(description!.length <= 180, `${title}: ${description!.length}`);
});

test('a list of names stops before the limit', () => {
  assert.equal(listUpTo('Do:', ['a', 'b', 'a']), 'Do: a, b.');
  assert.equal(listUpTo('Do:', ['one', 'x'.repeat(40)], 30), 'Do: one and more.');
});
