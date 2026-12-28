// How to beat the bosses on the campaign road, by boss name. Pages read this while they are built and hand it to the checklist,
// so the browser does not have to load every activity of the game for it.
import { activitiesOf, AREA_LIST } from './areas.ts';
import type { Source } from './types.ts';

export type BossTips = Record<string, { steps: string[]; danger?: string; source: Source }>;

const straight = (name: string) => name.replace(/’/g, "'");
export const BOSS_TIPS: BossTips = Object.fromEntries(AREA_LIST.flatMap(({ name }) => activitiesOf(name))
  .filter(({ kind }) => kind === 'boss')
  .map(({ name, steps, danger, sources }) => [straight(name), { steps, danger, source: sources[0] }]));
