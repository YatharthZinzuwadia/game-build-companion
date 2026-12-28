// Titles and descriptions of pages whose text comes from the data. Shown in search results and link previews.
import { ACTS } from '../data/campaign.ts';
import { ROUTE } from '../data/where.ts';
import { activitiesOf, type Area } from './areas.ts';
import type { Act } from './types.ts';

/** Google shows about 155 characters of a description. */
const ROOM = 155;

/** `start` followed by as many names as fit, so a description never ends in the middle of one. */
export function listUpTo(start: string, names: string[], room = ROOM) {
  let text = start;
  let count = 0;
  for (const name of new Set(names)) {
    const next = `${text}${count ? ', ' : ' '}${name}`;
    if (next.length > room - 10) break; // leaves space for " and more."
    text = next;
    count++;
  }
  return count === new Set(names).size ? `${text}.` : `${text} and more.`;
}

const actName = ({ act }: Area) => (act === 'maps' ? 'endgame' : ACTS.find(({ id }) => id === act)!.name);

/** "Final Letter (Deshar → Shambrin)" is just "Final Letter" in a search result. */
const bare = (name: string) => name.replace(/ \(.*\)$| → .*$/, '');

/** Says only what the page really has: not every area has a boss or a secret. */
export function areaText(area: Area) {
  const items = activitiesOf(area.name);
  if (area.name === 'Random encounters') return { title: 'PoE2 shrines, strongboxes, essences and Abyss', description: listUpTo('Random encounters in Path of Exile 2 and what to do at each:', items.map(({ name }) => bare(name))) };
  const parts = [
    items.some(({ kind }) => kind === 'boss') && 'bosses',
    items.some(({ kind }) => kind === 'quest' || kind === 'gem') && 'rewards',
    items.some(({ secret }) => secret) && 'secrets',
  ].filter(Boolean).join(', ').replace(/, (\w+)$/, ' and $1');
  const place = `PoE2 ${actName(area)}`;
  const what = area.level === 0 ? 'Town' : area.level ? `Level ${area.level} area` : 'Place';
  const start = `${what} in Path of Exile 2${area.act === 'maps' ? ' endgame' : `, ${actName(area)}`}.`;
  return {
    title: /secrets$/.test(area.name) ? `PoE2 ${area.name}` : `${area.name} (${place}): ${parts || (area.level === 0 ? 'who is in town' : 'way through')}`,
    description: items.length ? listUpTo(`${start} What to do in ${area.name}:`, items.map(({ name }) => bare(name))) : `${start} How to get to ${area.name}, what is there and where to go next.`,
  };
}

export function actText(act: Act) {
  const place = act.id === 'maps' ? 'endgame' : act.name;
  return {
    title: `PoE2 ${place} checklist: ${ROUTE[act.id] ? 'route, bosses and permanent rewards' : 'Atlas steps and boss keys'}`,
    description: listUpTo(`Path of Exile 2 ${place} (level ${act.lv[0]} to ${act.lv[1]}), step by step:`, act.items.map(([, task]) => bare(task))),
  };
}
