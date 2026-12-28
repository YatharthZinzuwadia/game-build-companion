// The campaign as one line of stops: every area in the order you reach it, with what to pick up there.
import AREAS from '../data/areas.json' with { type: 'json' };
import { ACTS } from '../data/campaign.ts';
import { FREE_GEMS, LOOK, ROUTE, TASKS } from '../data/where.ts';
import type { Act, ActId, FreeGem, Stop } from './types.ts';

type Task = Act['items'][number];
/** area is missing for something you can do in any map. */
export type TimelineStop = Partial<Stop> & { level?: number; bosses: string[]; look?: string; tasks: Task[]; gems: FreeGem[] };

/** Level and bosses of each campaign area. */
export const AREA_FACTS = new Map((AREAS as [number, number, string, string[]][]).map(([, level, name, bosses]) => [name, { level, bosses }]));

export function timelineOf(id: ActId): TimelineStop[] {
  const { items } = ACTS.find((act) => act.id === id)!;
  const gems = FREE_GEMS[id] ?? [];
  const route = ROUTE[id];
  if (route) return route.stops.map((stop) => ({
    ...stop, ...AREA_FACTS.get(stop.area)!, look: LOOK[stop.area],
    tasks: items.filter(([task]) => TASKS[task]?.area === stop.area), gems: gems.filter((gem) => gem.area === stop.area),
  }));
  // Maps have no fixed route: follow the checklist, and join neighbours in the same place.
  const stops: TimelineStop[] = [];
  for (const task of items) {
    const area = TASKS[task[0]]?.area;
    const last = stops.at(-1);
    if (last && last.area === area) last.tasks.push(task);
    else stops.push({ area, bosses: [], tasks: [task], gems: [] });
  }
  return stops;
}

export type Filters = { hideDone: boolean; speedrun: boolean };

/** What is left of an act with the filters on. `total` and `done` count the ticks that the speedrun filter lets through. */
export function filterStops(stops: TimelineStop[], checks: Record<string, 1>, { hideDone, speedrun }: Filters) {
  // A speedrun keeps the main road, permanent rewards and the gems the story hands you.
  const kept = !speedrun ? stops : stops
    .map((stop) => ({ ...stop, gems: stop.gems.filter(({ story }) => story) }))
    .filter(({ side, tasks, gems }) => !side || tasks.length + gems.length > 0);
  const ids = (stop: TimelineStop) => [...stop.tasks.map(([id]) => id), ...stop.gems.map(({ id }) => id)];
  const all = kept.flatMap(ids);
  const done = all.filter((id) => id in checks).length;
  // Without ticks of its own, an area counts as passed once something after it is ticked.
  const lastTicked = kept.findLastIndex((stop) => ids(stop).some((id) => id in checks));
  const left = !hideDone ? kept : kept
    .filter((stop, i) => (ids(stop).length ? ids(stop).some((id) => !(id in checks)) : i > lastTicked))
    .map((stop) => ({ ...stop, tasks: stop.tasks.filter(([id]) => !(id in checks)), gems: stop.gems.filter(({ id }) => !(id in checks)) }));
  return { stops: left, total: all.length, done };
}

/** Splits "+30 Spirit: right-click the skull" into the reward and the note after it. */
export function splitReward(reward: string): [reward: string, note?: string] {
  const [, head, note] = /^(.+?)(?:: |\. )(.+)$/.exec(reward) ?? [];
  return head ? [head, note] : [reward];
}

/** Unlocks that are no upgrade of the character, such as benches and Atlas steps. */
export const NOT_POWER = new Set(['a1a', 'a1g', 'e1', 'e2', 'e10', 'e3', 'e4', 'e5', 'e6', 'e7', 'e9']);

export type NextStep = { act: ActId; area?: string; id: string; name: string; /** Missing for a gem. */ task?: Task };
/**
 * What to do next: the first open tick after the last one made, in route order. Without ticks near your level, the start of the act for it.
 * `behind` are the permanent upgrades that were passed on the way.
 */
export function nextStep(timelines: [ActId, TimelineStop[]][], checks: Record<string, 1>, speedrun: boolean, start: ActId = 'act1'): { next?: NextStep; behind: NextStep[] } {
  const steps = timelines.flatMap(([act, stops]) => filterStops(stops, {}, { hideDone: false, speedrun }).stops.flatMap((stop): NextStep[] => [
    ...stop.tasks.map((task) => ({ act, area: stop.area, id: task[0], name: task[1], task })),
    ...stop.gems.map((gem) => ({ act, area: stop.area, id: gem.id, name: gem.text.split(/[.,]/)[0] })),
  ]));
  const last = steps.findLastIndex(({ id }) => id in checks);
  // Ticks two or more acts behind the level are old: nobody is that strong there, so go by the level instead.
  const place = (id: ActId) => timelines.findIndex(([act]) => act === id);
  const from = last < 0 || place(start) - place(steps[last].act) > 1 ? steps.findIndex(({ act }) => act === start) : last + 1;
  const open = (list: NextStep[]) => list.filter(({ id }) => !(id in checks));
  const passed = last < 0 ? [] : open(steps.slice(0, from));
  return { next: open(steps.slice(from))[0] ?? passed[0], behind: passed.filter(({ id, task }) => task && !NOT_POWER.has(id)) };
}

/** Colour of a reward's label. */
export function rewardTone([, , text, values]: Task): string {
  const kind = (['wp', 'sp', 'fire', 'cold', 'light'] as const).find((key) => values[key]);
  return kind ? { wp: 'points', sp: 'spirit', fire: 'fire', cold: 'cold', light: 'light' }[kind] : /ascendancy/i.test(text) ? 'ascend' : 'unlock';
}
