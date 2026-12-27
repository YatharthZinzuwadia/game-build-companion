// Jewels, crafting and what to do with gear you won't wear. Shown on /crafting, and per build on the Loot tab.
// One order per find, never a choice. Every row needs a source for game version 1.0 or later.
import type { Advice, Source } from '../lib/types.ts';

const cc = (page: string, name: string): Source => [`https://conquestcapped.com/guides/path-of-exile-2/${page}/`, name];
const CRAFT: Source = ['https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2', 'Crafting guide, 11 Dec'];
const BENCH: Source = ['https://maxroll.gg/poe2/resources/reforging-bench-guide', 'Bench guide, 11 Dec'];
const SALVAGE: Source = ['https://games.gg/path-of-exile-2/guides/path-of-exile-2-salvage-bench-how-to-salvage-and-disenchant-items/', 'Salvage guide, 23 Dec'];
const JEWEL_GUIDE = cc('best-jewels', 'Jewel guide, 17 Dec');
const pob = (file: string): Source => [`https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/blob/cce19dd/src/Data/${file}`, 'Path of Building data'];

/** Which jewel a build wants. `lines` are the game's words, best first. The number of sockets comes from its passive order. */
export type JewelPlan = { colour: 'Ruby' | 'Emerald' | 'Sapphire'; lines: string[]; proof: string; sources: Source[] };
export const JEWELS: Record<string, JewelPlan> = {
  duel: {
    colour: 'Ruby', lines: ['increased Global Physical Damage', 'increased Melee Damage', 'Gain 1 Rage on Melee Hit', 'increased Damage with Swords', 'increased Attack Damage'],
    proof: 'Worn by two strong players of this build, and named by a jewel guide.',
    sources: [['https://www.poebuilds.cc/poe2/build/sFEJmk6raCM', 'Player 1, 16 Dec'], ['https://www.poebuilds.cc/poe2/build/IVPeXBKNT2A', 'Player 2, 17 Dec'], JEWEL_GUIDE],
  },
  monk: {
    colour: 'Emerald', lines: ['increased Magnitude of Poison you inflict', 'increased Attack Speed', 'increased Damage with Bows', 'increased Projectile Damage'],
    proof: 'Worn by two strong players of this build, and named by a jewel guide.',
    sources: [['https://www.poebuilds.cc/poe2/build/wFSaoY38KQw', 'Player 1, 18 Dec'], ['https://www.poebuilds.cc/poe2/build/h1hfMg1Lyi0', 'Player 2, 10 Dec'], JEWEL_GUIDE],
  },
  druid: {
    colour: 'Ruby', lines: ['increased Totem Damage', 'increased Attack Damage', 'increased Global Physical Damage', 'to Maximum Rage'],
    proof: 'The kinds of damage its guide asks for. The order among them is our own.',
    sources: [['https://www.poe-vault.com/poe2/druid/shaman/rage-totems-build-guide', 'Druid endgame guide, 20 Dec'], pob('ModJewel.lua')],
  },
  ranger: {
    colour: 'Emerald', lines: ['increased Projectile Damage', 'increased Attack Speed', 'increased Critical Damage Bonus'],
    proof: 'Thin evidence: one strong player and one tier page.',
    sources: [['https://www.poebuilds.cc/poe2/build/qDwLWa-AIDo', 'Player, 21 Dec'], ['https://rankedboost.com/path-of-exile-2/builds/ice-shot-deadeye/', 'Build page, 21 Dec']],
  },
};

export const JEWEL_NOTE = 'Every good line can roll on a jewel you find at level 1, and lines have no tiers. A good one from Act 1 is still good in maps.';

export const JEWEL_BASIS = 'The orders are our own, worked out from the linked rules and each build’s passive order. Not tested in game.';

/** What to do with a jewel. The first row that fits counts. `keep` is this build's colour and how many to hold; the page for everyone leaves it out. */
export const jewelOrders = (keep?: { colour: string; sockets: number }): Advice[] => [
  { what: 'A unique, a Time-Lost jewel', act: 'Keep', text: 'In your stash. You can’t craft one. The Duelist and the Druid use Heart of the Well late.', source: JEWEL_GUIDE },
  { what: 'White, any colour', act: 'Sell', text: 'To any vendor, for gold. White items can’t be disenchanted or reforged.', source: SALVAGE },
  keep
    ? { what: `Blue or yellow ${keep.colour}, with a line above`, act: 'Keep', text: `Your best ${keep.sockets === 1 ? 'one' : keep.sockets}, in your stash until the socket opens. Two of the lines beat one.`, source: JEWEL_GUIDE }
    : { what: 'Blue or yellow Ruby or Emerald, with a line your build wants', act: 'Keep', text: 'As many as your build has sockets, in your stash until they open. The lines are in the table below.', source: JEWEL_GUIDE },
  ...(keep ? [{ what: 'Blue or yellow Ruby or Emerald, with a line your other character wants', act: 'Keep', text: 'All your characters share the stash. The Crafting page lists the lines for every build.', source: JEWEL_GUIDE }] : []),
  { what: 'Any other blue or yellow Ruby or Emerald', act: 'Reforge', text: 'Three of one colour and rarity at a time, into a new one. The bench opens in Act 3. Stash them until then.', source: BENCH },
  { what: 'Blue or yellow Sapphire', act: 'Disenchant', text: 'All of them. No build here uses one. Blue gives a Transmutation Shard, yellow a Regal Shard.', source: SALVAGE },
  { what: 'Diamond', act: 'Keep', text: 'If it has a line your build wants. It fits like any other jewel. No such line? Disenchant it.', source: pob('ModJewel.lua') },
];

/** Longer jobs, step by step. */
export const JEWEL_JOBS: { name: string; steps: string[]; sources: Source[] }[] = [
  {
    name: 'Put a jewel in its socket',
    steps: [
      'Take the socket on the passive tree with a normal point. Weapon set points don’t work on it.',
      'Take your best jewel from the stash.',
      'Blue with only one line? Use an Orb of Augmentation: it adds the second.',
      'Both lines good? Use a Regal Orb: the jewel turns yellow and gets a third. One bad line? Don’t.',
      'Open the passive tree and put the jewel in the socket. You can take it out again for free.',
      'After Act 6: use an Exalted Orb for the fourth line. That is the most a jewel holds.',
    ],
    sources: [CRAFT, JEWEL_GUIDE],
  },
  {
    name: 'Reforge three jewels into one',
    steps: [
      'Unlock the bench in Act 3: find The Molten Vault in The Drowned City, kill Mektul and bring the Hammer of Kamasa to Oswald.',
      'Open the Reforging Bench in a town or in your hideout.',
      'Put in three jewels of one colour and one rarity: three blue Rubies, or three yellow Emeralds.',
      'You get one new jewel of that colour and rarity. The three are gone for good.',
      'Have The Hooded One identify it, for free. Then follow the orders for jewels again.',
    ],
    sources: [BENCH],
  },
];

export const JEWEL_NEVER: Advice[] = [
  { what: 'Never', text: ['Spend an orb on a jewel before you have a socket.', 'Use Greater or Perfect orbs on a jewel: its lines have no tiers, so you gain nothing.', 'Use a Vaal Orb on a jewel you would miss: the result is random, and it can’t be changed after.', 'Combine a Ruby, an Emerald and a Sapphire into a Diamond: it rolls from 158 lines instead of 53, so a good one is far less likely.'], source: CRAFT },
];

/** Rings and charms share the jewels' names. */
export const NAMESAKES: Advice[] = [
  { what: '“Ruby”, “Emerald”, “Sapphire”', act: 'Jewel', text: 'It goes in a jewel socket on the passive tree.', source: JEWEL_GUIDE },
  { what: '“Ruby Ring”, “Sapphire Ring”', act: 'Ring', text: '20 to 30% fire or cold resistance. Keep your best one of each for bosses of that kind, and wear it while that resistance is your lowest. Other blue and yellow ones: sell to Renly in Act 1, disenchant later. White: sell.', source: pob('Bases/ring.lua') },
  { what: '“Ruby Charm”, “Sapphire Charm”', act: 'Charm', text: 'It goes on your belt and gives 25% fire or cold resistance for 4 seconds when that damage hits you. Keep one of each for bosses. Sell the rest. The Druid wears none.', source: pob('Bases/flask.lua') },
];
