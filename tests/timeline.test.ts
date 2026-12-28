import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ACTS } from '../src/data/campaign.ts';
import { FREE_GEMS } from '../src/data/where.ts';
import { BOSS_TIPS } from '../src/lib/bosses.ts';
import { filterStops, nextStep, NOT_POWER, rewardTone, splitReward, timelineOf } from '../src/lib/timeline.ts';

const OFF = { hideDone: false, speedrun: false };

test('the timeline holds every checklist item and free gem exactly once', () => {
  for (const { id, items } of ACTS) {
    const stops = timelineOf(id);
    assert.deepEqual(stops.flatMap(({ tasks }) => tasks.map(([task]) => task)).sort(), items.map(([task]) => task).sort());
    assert.equal(stops.flatMap(({ gems }) => gems).length, (FREE_GEMS[id] ?? []).length);
  }
});

test('the speedrun filter keeps every permanent reward', () => {
  for (const { id, items } of ACTS) {
    const { stops } = filterStops(timelineOf(id), {}, { ...OFF, speedrun: true });
    assert.equal(stops.flatMap(({ tasks }) => tasks).length, items.length);
    assert.ok(stops.every(({ gems }) => gems.every(({ story }) => story)));
  }
});

test('hiding completed leaves nothing of a finished act', () => {
  const all = timelineOf('act1');
  const checks = Object.fromEntries(all.flatMap(({ tasks, gems }) => [...tasks.map(([id]) => id), ...gems.map(({ id }) => id)]).map((id) => [id, 1 as const]));
  const { stops, total, done } = filterStops(all, checks, { ...OFF, hideDone: true });
  assert.equal(stops.length, 0);
  assert.equal(total, done);
});

test('a reward is split from the note after it', () => {
  assert.deepEqual(splitReward('+30 Spirit: right-click the skull'), ['+30 Spirit', 'right-click the skull']);
  assert.deepEqual(splitReward('2 weapon set points'), ['2 weapon set points']);
});

const LINES = ACTS.map(({ id }): [typeof id, ReturnType<typeof timelineOf>] => [id, timelineOf(id)]);
test('the next step follows the last tick, not the first gap', () => {
  const ids = LINES[0][1].flatMap(({ tasks, gems }) => [...tasks.map(([id]) => id), ...gems.map(({ id }) => id)]);
  const { next, behind } = nextStep(LINES, { [ids[6]]: 1 }, false);
  assert.equal(next?.id, ids[7]);
  assert.ok(behind.every(({ id }) => ids.indexOf(id) < 6 && !NOT_POWER.has(id)));
});
test('without ticks the next step is in the act for your level', () => {
  const { next, behind } = nextStep(LINES, {}, false, 'act3');
  assert.equal(next?.act, 'act3');
  assert.deepEqual(behind, []);
  assert.equal(nextStep(LINES, { a1b: 1 }, false, 'act3').next?.act, 'act3');
  assert.equal(nextStep(LINES, { a1b: 1 }, false, 'act2').next?.act, 'act1');
});
test('at the end, what was skipped comes next, and then nothing', () => {
  const all = LINES.flatMap(([, stops]) => stops.flatMap(({ tasks, gems }) => [...tasks.map(([id]) => id), ...gems.map(({ id }) => id)]));
  const but = (skip?: string) => Object.fromEntries(all.filter((id) => id !== skip).map((id) => [id, 1 as const]));
  assert.equal(nextStep(LINES, but('a1b'), false).next?.id, 'a1b');
  assert.equal(nextStep(LINES, but(), false).next, undefined);
});
test('ascendancy rewards have their own colour', () => assert.equal(rewardTone(ACTS[1].items.find(([id]) => id === 'a2e')!), 'ascend'));
test('every tip belongs to a boss of the campaign list', () => {
  const bosses = LINES.flatMap(([, stops]) => stops.flatMap((stop) => stop.bosses));
  assert.deepEqual(bosses.filter((name) => !BOSS_TIPS[name]?.bring), ['Heart of the Blight']);
  assert.ok(bosses.filter((name) => BOSS_TIPS[name]?.fight).length >= 35);
});
