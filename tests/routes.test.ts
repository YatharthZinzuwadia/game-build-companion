import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { classHref, ROUTES } from '../src/lib/routes.ts';

test('every address has its folder', () => {
  for (const path of Object.values(ROUTES)) assert.ok(existsSync(`src/app${path}`), path);
  assert.equal(classHref('monk', 'invoker'), '/poe2/classes/monk/invoker');
});

test('links are built from routes.ts, not written out', () => {
  // Matches '/campaign', "/poe2/areas and the like. PageProps<'/poe2/...'> is a type that Next.js wants spelled out.
  const names = Object.values(ROUTES).map((path) => path.split('/').pop()).join('|');
  const written = new RegExp(`(?<!Props<)['"\`(](/poe2)?/(${names})\\b`);
  for (const file of globSync('src/{app,components,lib}/**/*.{ts,tsx}')) assert.doesNotMatch(readFileSync(file, 'utf8'), written, file);
});
