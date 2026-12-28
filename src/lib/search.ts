// Everything the quick search can jump to. Large, so the search window loads it when it opens first.
import { BUILDS } from '../data/builds/index.ts';
import { ACTS } from '../data/campaign.ts';
import CLASSES from '../data/classes.json' with { type: 'json' };
import { THINGS } from '../data/how.ts';
import { actHref } from './acts.ts';
import { activitiesOf, AREA_LIST, areaHref } from './areas.ts';
import { PAGES } from './nav.ts';
import { TABS, tabHref } from './tabs.ts';
import type { Activity } from './types.ts';
import { classHref } from './routes.ts';

/** kind is shown next to the name; text is searched too, but counts for less; build ties a gem or item to one guide. */
export type Hit = { name: string; kind: string; note: string; href: string; text?: string; build?: string; /** Checklist id, for things that can be ticked off. */ tick?: string };

const KIND: Partial<Record<Activity['kind'], string>> = { quest: 'Reward', gem: 'Free gem', boss: 'Boss', rare: 'Rare enemy', magic: 'Magic enemy', person: 'Person', side: 'Side area', room: 'Hidden room', chest: 'Chest', item: 'Item', puzzle: 'Puzzle', event: 'Event' };
const actName = (id: string) => ACTS.find((act) => act.id === id)!.name;

export const HITS: Hit[] = [
  ...PAGES.map(([href, name, note]) => ({ name, kind: 'Page', note, href })),
  ...ACTS.map(({ id, name, hub, boss }) => ({ name: `${name} checklist`, kind: 'Act', note: `${hub} to ${boss}`, href: actHref(id), text: `${hub} ${boss}` })),
  ...(CLASSES as { id: string; name: string; ascendancies: { id: string; name: string }[] }[]).flatMap(({ id, name, ascendancies }) => [
    { name, kind: 'Class', note: ascendancies.map((a) => a.name).join(', '), href: classHref(id) },
    ...ascendancies.map((a) => ({ name: a.name, kind: 'Ascendancy', note: name, href: classHref(id, a.id) })),
  ]),
  ...BUILDS.flatMap((b) => {
    const guide = `${b.cls}, ${b.name}`;
    return [
      { name: `${b.name} ${b.cls}`, kind: 'Build', note: b.ascendancy, href: tabHref(b.slug, 'now') },
      ...TABS.filter(({ id }) => id !== 'now').map((tab) => ({ name: `${b.cls} ${tab.label.toLowerCase()}`, kind: 'Guide', note: `${guide}: ${tab.title}`, href: tabHref(b.slug, tab.id), text: b.name, build: b.id })),
      ...Object.keys(b.skills).map((name) => ({ name, kind: 'Gem', note: guide, href: tabHref(b.slug, 'skills'), build: b.id })),
      ...b.uniques.map(([name]) => ({ name, kind: 'Item', note: guide, href: tabHref(b.slug, 'gear'), build: b.id })),
    ];
  }),
  ...AREA_LIST.flatMap(({ name, act, level }) => [
    { name, kind: level === 0 ? 'Town' : 'Area', note: actName(act), href: areaHref(name) },
    ...activitiesOf(name).map((item) => ({ name: item.name, kind: KIND[item.kind] ?? 'To do', note: `${name}, ${actName(act)}`, href: `${areaHref(name)}#${item.id}`, text: [item.spot, item.get].join(' '), tick: item.id })),
  ]),
  ...Object.entries(THINGS).filter(([, { area }]) => area).map(([name, { what, get, area }]) => ({ name, kind: what.split(',')[0], note: area!, href: areaHref(area!), text: get })),
];

// "jiquanis" finds "Jiquani’s".
const plain = (text: string) => text.toLowerCase().replace(/['’]/g, '');
const INDEX = HITS.map((hit) => ({ hit, name: plain(hit.name), all: plain(`${hit.name} ${hit.kind} ${hit.note} ${hit.text ?? ''}`) }));

/** Best matches first. A permanent reward also counts by what it gives, so "spirit" lists where to get Spirit. Every typed word has to appear; `build` is the open guide, whose gems and items win. */
export function search(query: string, build: string | null = null, limit = 12): Hit[] {
  const typed = plain(query).trim();
  if (!typed) return [];
  const words = typed.split(/\s+/);
  const scored = INDEX.flatMap(({ hit, name, all }) => {
    if (!words.every((word) => all.includes(word))) return [];
    let score = name === typed ? 100 : name.startsWith(typed) ? 60 : ` ${name}`.includes(` ${typed}`) ? 45 : name.includes(typed) ? 30 : words.every((word) => name.includes(word)) ? 20 : hit.kind === 'Reward' ? 40 : 5;
    if (hit.build) score += hit.build === build ? 4 : -2;
    return [{ hit, score }];
  }).sort((a, b) => b.score - a.score || a.hit.name.length - b.hit.name.length);
  // A gem that several builds use shows once.
  const seen = new Set<string>();
  return scored.map(({ hit }) => hit).filter(({ name, kind, build: owner, note }) => {
    const key = owner && kind !== 'Guide' ? `${name}|${kind}` : `${name}|${kind}|${note}`;
    return !seen.has(key) && seen.add(key);
  }).slice(0, limit);
}
