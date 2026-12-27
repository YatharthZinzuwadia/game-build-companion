// Mercenary: what to do with spares, orbs, gems and quest rewards. Our own call for this build, from its gems and gear, unless a guide is named.
import type { BuildExtras, Source } from '../../lib/types.ts';
import { ANOINT, LEVELING, NPCS, OLROTH, PICK_OLROTH, POB, SKILLS, anoint, goldRows, orb, skill, spirit, stones } from './shared.ts';

const GUIDE: Source = ['https://conquestcapped.com/guides/path-of-exile-2/incendiary-shot-gemling-build/', 'Mercenary guide, 16 Dec'];
const START: Source = ['https://conquestcapped.com/guides/path-of-exile-2/mercenary-leveling/', 'Mercenary leveling, 12 Dec'];
const NSG: Source = ['https://ninthskygames.com/en/poe2/guides/incendiary-shot-gemling-legionnaire', 'Gemling guide, 22 Dec'];
const gold = goldRows({ what: 'Gold', text: ['Check Renly at levels 5, 10 and 15 for a better crossbow.', 'Buy Greater flasks from Una at level 10.', 'Buy boots with movement speed.'], source: START }, 'A better crossbow.');
const KEEP = { what: 'Mist Whisper, Belly of the Beast, Alpha’s Howl, Heart of the Well, Prism of Belief', act: 'Keep', text: 'In your stash. Your build uses them.', source: GUIDE };
const bow = (text: string | string[]) => [{ what: 'Weapon', text, source: POB }];
const PRISM_LATER = orb('Gemcutter’s Prism', 'Keep', 'It is for Incendiary Shot at level 65.', LEVELING);

export const mercenary: BuildExtras = {
  cuts: {
    act1: [
      'First two Uncut Skill Gems: Permafrost Bolts and Fragmentation Rounds.',
      'Third Uncut Skill Gem: Explosive Grenade.',
      'Uncut Skill Gem from the Brambleghast: Frost Bomb.',
      'Spirit gem from the King in the Mists: Herald of Ash.',
      'Level 5 gem from Leitis: Galvanic Rounds. Cut it at level 14.',
      'Uncut Support Gems, in this order: Ice Bite I, Elemental Armament I, a second Elemental Armament I, Rapid Attacks I, Fire Attunement, a second Rapid Attacks I.',
    ],
    act2: [
      'Zarka’s level 5 and level 7 gems: raise Galvanic Rounds.',
      'Spirit gem from The Lost City: raise Herald of Ash.',
      'Level 1 support gem: Lightning Attunement for Galvanic Rounds.',
      'Level 2 support gems, in this order: Elemental Armament II for Galvanic Rounds, then Nova Projectiles and Encroaching Ground. The last two are for level 65.',
    ],
    act3: [
      'Level 9 gem from Rootdredge: raise Galvanic Rounds.',
      'Spirit gem from Ignagduk: raise Herald of Ash.',
      'Level 3 support gems, in this order: Swift Affliction II, Elemental Focus, Magnified Area II. They are for level 65.',
    ],
    act4: [
      'Stormblast Bolts: from the level 11 gem of the runic stone in Aggorat (Act 3), at level 41. Don’t have that one? Use the level 12 gem from the Blind Beast at level 46.',
      'Every other skill gem: raise Stormblast Bolts, then Galvanic Rounds.',
      'Next level 1 support gem: Concentrated Area. Next level 2: a second Elemental Armament II. Both are for Stormblast Bolts.',
      'Level 4 support gems, in this order: Searing Flame III, Short Fuse II. They are for level 65.',
    ],
    act5: [
      'Level 14 gem from Elwynian: keep it for Incendiary Shot at level 65.',
      'Level 5 support gem: Ignite III. None dropped? Buy it at the Currency Exchange.',
    ],
    act6: ['Keep your best two skill gems for Incendiary Shot and Oil Grenade at level 65.', 'Spirit gem of level 14 or higher: Eternal Rage, at level 58.'],
  },
  picks: {
    source: GUIDE,
    of: {
      a2b: ['30% increased Charm Charges gained'],
      a3b: ['25% increased Stun Threshold'],
      a4d: ['Tawhoa: +5% lightning resistance. Tasalio: +5% cold resistance. Ngamahu: +5% fire resistance', { fire: 5, cold: 5, light: 5 }],
      a4f: ['Kaom’s Lesson: 30% increased Armour, Evasion and Energy Shield'],
      a4g: ['30% increased Life recovery from flasks'],
      e9: PICK_OLROTH,
    },
  },
  spare: {
    act1: [
      skill('Raise Fragmentation Rounds, then Permafrost Bolts. A + on the gem means you can. No +? Keep the gem until you have the level.'),
      spirit('Raise Herald of Ash. Don’t cut a second spirit skill: Act 1 gives Spirit for one.'),
      gold.act1,
    ],
    act2: [skill('Raise Galvanic Rounds, then Fragmentation Rounds.'), spirit('Raise Herald of Ash.'), gold.act2],
    act3: [skill('Raise Galvanic Rounds, then Permafrost Bolts.'), spirit('Raise Herald of Ash.'), gold.act3],
    act4: [skill('Raise Stormblast Bolts, then Galvanic Rounds.'), spirit('Raise Herald of Ash.'), gold.act4],
    act5: [skill('Raise Stormblast Bolts.'), spirit('Keep one of level 14 or higher for Eternal Rage.'), gold.act5],
    act6: [
      { what: 'Uncut gems', text: ['Cut Eternal Rage from a spirit gem of level 14 or higher, at level 58.', 'Keep your best two skill gems for level 65. Raise Stormblast Bolts with the rest.'], source: SKILLS },
      { what: 'Gold', text: ['Keep 37,000 for the tree change at level 65.', 'A better crossbow with the rest.'], source: LEVELING },
    ],
    maps: [
      skill(['Cut Incendiary Shot from your best gem and Oil Grenade from the next.', 'Raise them in that order.', 'Sell the rest at the Currency Exchange.']),
      spirit(['Raise Eternal Rage, then Herald of Ash.', 'Sell the rest.']),
      gold.maps,
    ],
  },
  remnants: stones({
    act1: { tangle: 'Raise Fragmentation Rounds at level 6.', consort: 'Use it on your crossbow.', ramparts: 'Raise Galvanic Rounds at level 14.', manor: 'Keep it for a white Varnished Crossbow at level 16.' },
    act2: { outskirts: 'Raise Herald of Ash.', gates: 'Keep it for Incendiary Shot at level 65.', badlands: 'Use it on Galvanic Rounds, then put Lightning Attunement in the third socket.' },
    act3: { waterways: 'Raise Herald of Ash.', jungle: 'Cut the next support on your list.', crypts: 'Raise Galvanic Rounds.', kopec: 'Raise Herald of Ash.', aggorat: 'Keep it. Cut Stormblast Bolts from it at level 41.' },
    act4: { kin: 'Keep it for Incendiary Shot at level 65.', kedge: 'Cut the next support on your list.', ngakanu: 'Keep it for Incendiary Shot at level 65.' },
  }),
  unlocks: { maps: [OLROTH, anoint('Flamekeeper', 65, ['Diluted Liquid Guilt', 'Diluted Liquid Ire', 'Diluted Liquid Ire'], '4 Exalted Orbs')] },
  bases: {
    act1: [...bow(['Level 1: Makeshift Crossbow.', 'Level 5: Tense Crossbow (9 Str, 9 Dex).', 'Level 10: Sturdy Crossbow (13 Str, 13 Dex).']), { what: 'Armour', text: 'Pieces with armour, or armour and evasion. Look for life and resistances.', source: POB }],
    act2: bow(['Level 16: Varnished Crossbow (19 Str, 19 Dex). It loads an extra bolt.', 'Level 26: Alloy Crossbow (28 Str, 28 Dex).']),
    act3: bow(['Level 33: Bombard Crossbow (34 Str, 34 Dex). Grenades fire one more.', 'Level 38: Construct Crossbow (39 Str, 39 Dex).']),
    act4: bow(['Level 45: Blackfire Crossbow (45 Str, 45 Dex).', 'Level 50: Piercing Crossbow (49 Str, 49 Dex).']),
    act5: bow('Level 57: Dedalian Crossbow (56 Str, 56 Dex).'),
    act6: bow('Level 62: Bleak Crossbow (60 Str, 60 Dex).'),
    maps: [
      ...bow(['Level 67: Flexed Crossbow or Stout Crossbow (74 Str, 74 Dex).', 'Level 79: Siege Crossbow (89 Str, 89 Dex). Grenades fire one more.', 'Never a Trarthan Cannon: it fires no bolts.']),
      { what: 'Runes', text: ['Crossbow: 2 Greater Desert Runes. Body armour: 2 Greater Storm Runes.', 'You can’t take a rune out, so wait for gear you will keep.'], source: NSG },
    ],
  },
  missing: {
    act5: [{ what: 'A better weapon', text: ['Buy a crossbow with Instant Buyout on the trade site.', 'Can’t pay? Gamble for a crossbow at Alva in the Ziggurat Encampment (Act 3).'], source: NPCS }],
  },
  orbs: {
    act1: [orb('Lesser Jeweller’s Orb', 'Keep', 'It is for Galvanic Rounds.'), PRISM_LATER],
    act2: [
      orb('Lesser Jeweller’s Orb', 'Use', 'On Galvanic Rounds, then put Lightning Attunement in the third socket.'), PRISM_LATER,
      orb('Lesser Essence of Flames, Ice, Electricity, Battle, Seeking, Opulence', 'Use', 'Flames only: on a magic crossbow without fire damage. Sell the others at the Currency Exchange.', POB),
    ],
    act3: [orb('Lesser Jeweller’s Orb', 'Keep', 'It is for Oil Grenade at level 65.'), PRISM_LATER],
    act4: [orb('Lesser Jeweller’s Orb', 'Keep', 'It is for Oil Grenade at level 65.'), orb('Greater Jeweller’s Orb', 'Keep', 'It is for Incendiary Shot at level 65.'), PRISM_LATER],
    act5: [orb('Greater Jeweller’s Orb', 'Keep', 'It is for Incendiary Shot at level 65.'), PRISM_LATER],
    maps: [
      orb('Perfect Jeweller’s Orb', 'Use', 'On Incendiary Shot, then Oil Grenade. Sell the rest.', GUIDE),
      orb('Greater Jeweller’s Orb', 'Use', 'On Incendiary Shot, then Oil Grenade. Sell the rest.', GUIDE),
      orb('Lesser Jeweller’s Orb', 'Use', 'On Incendiary Shot, then Oil Grenade. Sell the rest.', GUIDE),
      orb('Gemcutter’s Prism', 'Use', 'On Incendiary Shot, then Oil Grenade. Sell the rest.', GUIDE),
    ],
  },
  keep: [KEEP],
  keepMaps: [KEEP, { what: 'Liquid Emotions', act: 'Keep', text: 'The ones for Flamekeeper, listed under Unlock these. Sell every other one.', source: ANOINT }],
  farming: {
    'Act 1': [{ what: 'Weapon', text: 'Check Renly for a crossbow at every new level. At level 5 look for a Tense Crossbow, at level 10 for a Sturdy one.', source: START }],
    'Act 5': [{ what: 'Weapon', text: 'No seller in Act 5 is known to sell crossbows. Buy one on the trade site.', source: NPCS }],
  },
};
