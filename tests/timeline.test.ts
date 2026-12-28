import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ACTS } from '../src/data/campaign.ts';
import { FREE_GEMS } from '../src/data/where.ts';
import { filterStops, splitReward, timelineOf } from '../src/lib/timeline.ts';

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
