// What to bring against and how to beat the bosses on the campaign road, by boss name. Pages read this while they are built and hand it to the checklist,
// so the browser does not have to load every activity of the game for it.
import { BOSS_RESIST } from '../data/boss-damage.ts';
import { activitiesOf, AREA_LIST } from './areas.ts';
import type { Source } from './types.ts';

/** Label with the resistance to bring, its colour, and the page that says so. */
type Bring = { text: string; tone: string; href: string };
export type BossTips = Record<string, { fight?: { steps: string[]; danger?: string; source: Source }; bring?: Bring }>;

function bringFor(name: string): Bring | undefined {
  const [bring, href, mostlyPhysical] = BOSS_RESIST[name] ?? [];
  if (!bring || !href) return undefined;
  if (mostlyPhysical || !bring.length) return { text: mostlyPhysical ? 'Mostly physical' : 'Physical only', tone: 'unlock', href };
  const every = ['fire', 'cold', 'lightning'].every((element) => (bring as string[]).includes(element));
  const words = every ? 'all' : bring.slice(0, 2).join(' and ');
  return { text: `${words[0].toUpperCase()}${words.slice(1)} res`, tone: every ? 'unlock' : bring[0] === 'lightning' ? 'light' : bring[0], href };
}


const straight = (name: string) => name.replace(/’/g, "'");
const FIGHTS = new Map(AREA_LIST.flatMap(({ name }) => activitiesOf(name))
  .filter(({ kind }) => kind === 'boss')
  .map(({ name, steps, danger, sources }) => [straight(name), { steps, danger, source: sources[0] }]));
export const BOSS_TIPS: BossTips = Object.fromEntries([...new Set([...FIGHTS.keys(), ...Object.keys(BOSS_RESIST)])]
  .map((name) => [name, { fight: FIGHTS.get(name), bring: bringFor(name) }]));
