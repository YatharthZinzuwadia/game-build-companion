import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { THEME_COLOR } from '../src/lib/theme.ts';

const css = readFileSync(new URL('../src/app/globals.css', import.meta.url), 'utf8');
const names = (block: string) => [...block.matchAll(/(--[\w-]+):/g)].map(([, name]) => name).filter((name) => name !== '--accent').sort();

test('both themes set the same colours, and the browser bar matches', () => {
  const dark = /:root,\.treewrap[^{]*\{([^}]*)\}/.exec(css)![1];
  const light = /:root\.light\{([^}]*)\}/.exec(css)![1];
  assert.deepEqual(names(light), names(dark));
  assert.ok(dark.includes(`--bg:${THEME_COLOR.dark}`) && light.includes(`--bg:${THEME_COLOR.light}`));
});
