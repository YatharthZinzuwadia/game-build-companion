// Search strings for the search box of a vendor or stash tab. The game reads them as text patterns:
// "a|b" shows items with a or b, "a" "b" needs both, "!a" hides a, and a box holds 250 characters.
import type { Source } from './types.ts';

export const SEARCH_SOURCES: Source[] = [
  ['https://conquestcapped.com/guides/path-of-exile-2/regex/', 'Search strings, 11 Dec'],
  ['https://allthings.how/path-of-exile-2-regex/', 'Search rules, 23 Dec'],
];
export const MAX_LENGTH = 250;

/** Finished strings from the first source, word for word. */
export const READY: { name: string; finds: string; text: string }[] = [
  { name: 'Swords', finds: 'Swords, move speed boots, physical and added damage, attack speed, melee levels', text: String.raw`"sword|\d+% i.+mov|d ph|ds .+da|ee skills$|ck spe"` },
  { name: 'Bows', finds: 'Sockets, move speed boots, physical and added damage, projectile levels, attack speed', text: String.raw`"ts: S|\d+% i.+mov|d Ph|ds .+Da|ll P|k Sp"` },
  { name: 'Maces and other melee', finds: 'Sockets, move speed boots, physical and added damage, melee levels, attack speed', text: String.raw`"ts: S|\d+% i.+mov|d Ph|ds .+Da|ll M|k Sp"` },
  { name: 'Daggers', finds: 'Daggers, move speed boots, physical and added damage, melee levels, attack speed', text: String.raw`"dagger|\d+% i.+mov|d ph|ds .+da|ee skills$|ck spe"` },
  { name: 'Quarterstaves', finds: 'Quarterstaves, melee levels, move speed boots, elemental attack damage. Hides quivers', text: '"!(uiv)" "melee|quarter|mov|[egdl] da.* to a"' },
  { name: 'Spells', finds: 'Move speed boots, spell and chaos damage, spell levels, life, mana, energy shield', text: String.raw`"\d+% i.+mov|d Spell D|os D|ell s|Lif|m En|red w"` },
];

/** One tick box: what it finds, the pattern, and a line as the game writes it, used by the tests. */
export type Part = { id: string; label: string; pattern: string; example: string };
export const PARTS: Record<string, Part[]> = {
  'Boots and defence': [
    { id: 'move', label: 'Movement speed', pattern: 'movement speed', example: '20% increased Movement Speed' },
    { id: 'life', label: 'Life', pattern: 'to maximum life', example: '+45 to maximum Life' },
    { id: 'es', label: 'Energy shield', pattern: 'to maximum energy shield', example: '+30 to maximum Energy Shield' },
    { id: 'spirit', label: 'Spirit', pattern: 'o sp', example: '+30 to Spirit' },
    { id: 'rarity', label: 'Item rarity', pattern: 'rarity of items found', example: '12% increased Rarity of Items found' },
  ],
  Resistances: [
    { id: 'fire', label: 'Fire', pattern: 'fire resistance', example: '+20% to Fire Resistance' },
    { id: 'cold', label: 'Cold', pattern: 'cold resistance', example: '+20% to Cold Resistance' },
    { id: 'light', label: 'Lightning', pattern: 'lightning resistance', example: '+20% to Lightning Resistance' },
    { id: 'all', label: 'All elements', pattern: 'all elemental resistances', example: '+8% to all Elemental Resistances' },
    { id: 'chaos', label: 'Chaos', pattern: 'chaos resistance', example: '+11% to Chaos Resistance' },
  ],
  Damage: [
    { id: 'phys', label: 'Physical damage', pattern: 'd ph', example: '60% increased Physical Damage' },
    { id: 'added', label: 'Added attack damage', pattern: 'ds .+da', example: 'Adds 5 to 9 Fire Damage to Attacks' },
    { id: 'aspd', label: 'Attack speed', pattern: 'ck spe', example: '12% increased Attack Speed' },
    { id: 'spell', label: 'Spell damage', pattern: 'spell damage', example: '40% increased Spell Damage' },
    { id: 'cast', label: 'Cast speed', pattern: 'cast speed', example: '10% increased Cast Speed' },
  ],
  '+ Levels of skills': [
    { id: 'melee', label: 'Melee', pattern: 'ee skills$', example: '+2 to Level of all Melee Skills' },
    { id: 'proj', label: 'Projectile', pattern: 'ile skills$', example: '+2 to Level of all Projectile Skills' },
    { id: 'spells', label: 'Spell', pattern: 'all sp.*ls$', example: '+1 to Level of all Spell Skills' },
    { id: 'minion', label: 'Minion', pattern: 'ion skills$', example: '+1 to Level of all Minion Skills' },
  ],
  'Item itself': [
    { id: 'socket', label: 'Has sockets', pattern: 'ts: S', example: 'Sockets: S S' },
    { id: 'quality', label: 'Has quality', pattern: String.raw`y: \+`, example: 'Quality: +12%' },
    { id: 'rare', label: 'Rare', pattern: 'y: r', example: 'Rarity: Rare' },
    { id: 'unique', label: 'Unique', pattern: 'y: u', example: 'Rarity: Unique' },
  ],
};
const ALL = Object.values(PARTS).flat();

/** The string for the ticked boxes. `every` = an item needs all of them instead of any. */
export function searchString(ids: string[], every: boolean, corrupted = true): string {
  const picked = ALL.filter(({ id }) => ids.includes(id)).map(({ pattern }) => pattern);
  const wanted = !picked.length ? [] : every ? picked.map((p) => `"${p}"`) : [`"${picked.join('|')}"`];
  return [...(corrupted || !picked.length ? [] : ['"!corr"']), ...wanted].join(' ');
}
