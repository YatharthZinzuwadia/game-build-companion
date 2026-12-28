import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { BUILDS } from '../src/data/builds/index.ts';
import PLANNER from '../src/data/planner.json' with { type: 'json' };
import { cursorForLevel, stateAt } from '../src/lib/passives.ts';
import { ascendancyPassives, plannerFile, slotsFor } from '../src/lib/planner.ts';
import type { PathData } from '../src/lib/types.ts';

const pathOf = (id: string) => JSON.parse(readFileSync(new URL(`../src/data/paths/${id}.json`, import.meta.url), 'utf8')) as PathData;
const FILES = BUILDS.map((build) => ({ build, path: pathOf(build.id), file: plannerFile(build, pathOf(build.id), 'https://example.com/guide', 'Someone') }));
const inside = ([from, to]: [number, number], level: number) => from <= level && level <= to;

test('every file keeps to the official format', () => {
  const gems = new Set(Object.values(PLANNER.gems as unknown as Record<string, (string | null)[]>).flatMap(([skill, support]) => [skill, support]));
  const allowed = { passives: ['id', 'level_interval', 'weapon_set', 'additional_text'], skills: ['id', 'level_interval', 'additional_text', 'support_skills'], inventory_slots: ['inventory_id', 'slot_x', 'level_interval', 'additional_text'] };
  for (const { build, file } of FILES) {
    for (const [list, keys] of Object.entries(allowed)) for (const entry of file[list as keyof typeof allowed]) {
      assert.ok(Object.keys(entry).every((key) => keys.includes(key)), `${build.id} ${list}`);
      const [from, to] = entry.level_interval;
      assert.ok(Number.isInteger(from) && from >= 1 && from <= to && to <= 100, `${build.id} ${JSON.stringify(entry)}`);
      assert.doesNotMatch(entry.additional_text ?? '', /[{}]/);
    }
    assert.ok(file.passives.every(({ id, weapon_set }) => id && [undefined, 1, 2].includes(weapon_set)));
    assert.ok(file.skills.every(({ id, support_skills = [] }) => [id, ...support_skills].every((gem) => gems.has(gem))));
  }
});

test('at every level the file lights the same passives as the site', () => {
  for (const { build, path, file } of FILES) {
    const own = file.passives.filter(({ id }) => !id.startsWith('Ascendancy'));
    for (let level = 2; level <= 100; level++) {
      const site = [...stateAt(path, cursorForLevel(path, level)).keys()].map((node) => PLANNER.passives[node]).sort();
      assert.deepEqual(own.filter((p) => inside(p.level_interval, level)).map(({ id }) => id).sort(), site, `${build.id} level ${level}`);
    }
  }
});

test('each trial adds exactly two ascendancy points', () => {
  for (const { build } of FILES) {
    const picks = ascendancyPassives(build);
    for (const level of [22, 40, 60, 75]) assert.equal(picks.filter(({ level_interval }) => level_interval[0] === level).length, 2, `${build.id} ${level}`);
  }
});

test('no slot gets two notes at once, and only jewels and runes have no slot', () => {
  for (const { build, file } of FILES) {
    for (const stage of build.stages) {
      const now = file.inventory_slots.filter((slot) => inside(slot.level_interval, stage.from)).map(({ inventory_id, slot_x = 0 }) => `${inventory_id}/${slot_x}`);
      assert.equal(new Set(now).size, now.length, `${build.id} ${stage.id}: ${now}`);
      for (const label of Object.keys(build.gear[stage.id].slots)) assert.ok(slotsFor(label).length || /jewel|rune/i.test(label), label);
    }
  }
});

test('gems that are left out are only the ones the game cannot show', () => {
  const left = FILES.flatMap(({ build }) => build.stages.flatMap(({ id }) => build.loadout[id].map(({ s }) => s))).filter((name) => !(name in PLANNER.gems));
  assert.deepEqual([...new Set(left)].sort(), ['Bind Spectre', 'Mace Strike']);
  const supports = FILES.flatMap(({ build }) => build.stages.flatMap(({ id }) => build.loadout[id].flatMap(({ sup }) => sup))).filter((name) => !(PLANNER.gems as unknown as Record<string, (string | null)[]>)[name]?.[1]);
  assert.deepEqual([...new Set(supports)], []);
});
