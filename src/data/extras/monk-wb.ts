// Whirling Blades Monk: what to do with spares, orbs, gems and quest rewards. Our own call for this build, from its gems and gear, unless a guide is named.
import type { BuildExtras, Source } from '../../lib/types.ts';
import { ANOINT, LEVELING, NPCS, OLROTH, PICK_OLROTH, POB, SKILLS, anoint, goldRows, orb, skill, spirit, stones } from './shared.ts';

const GUIDE: Source = ['https://rankedboost.com/path-of-exile-2/builds/whirling-blades-acolyte-of-chayula/', 'Whirling Blades guide, 21 Dec'];
const DECAY: Source = ['https://conquestcapped.com/guides/path-of-exile-2/acolyte-of-decay-build/', 'Acolyte of Decay guide, 15 Dec'];
const gold = goldRows({ what: 'Gold', text: ['Buy two daggers, then better ones at levels 5, 10 and 15.', 'Buy Greater flasks from Una at level 10.', 'Buy boots with movement speed.'], source: LEVELING }, 'Better daggers.');
const KEEP = { what: 'Winter’s Bite, Ghostmarch, Essentia Sanguis, Headhunter, Mageblood', act: 'Keep', text: 'In your stash. Your build uses them.', source: GUIDE };
const daggers = (text: string | string[]) => [{ what: 'Weapon', text, source: POB }];
const PRISM = 'Gemcutter’s Prism', LESSER = 'Lesser Jeweller’s Orb', GREATER = 'Greater Jeweller’s Orb';

export const monkBlades: BuildExtras = {
  cuts: {
    act1: [
      'Keep your first two Uncut Skill Gems until you hold two daggers. Then cut Ethereal Knives and Viper Strike.',
      'Third Uncut Skill Gem: Shroud.',
      'Spirit gem from the King in the Mists: Jagged Edge.',
      'Level 5 gem from Leitis: raise Ethereal Knives at level 14.',
      'Uncut Support Gems, in this order: Chain I, Brutality I, Rapid Attacks I, Swift Affliction I, Conceal, Magnified Area I.',
    ],
    act2: [
      'Level 5 gem from Zarka (Vastiri Outskirts): raise Viper Strike.',
      'Level 7 gem from Zarka (The Halani Gates): raise Ethereal Knives at level 22.',
      'Spirit gem from The Lost City: raise Jagged Edge.',
      'First level 2 support gem: Chain II. Keep it for Whirling Blades.',
    ],
    act3: [
      'Level 9 gem from Rootdredge: Despair. Cut it at level 31.',
      'Your next Uncut Skill Gem of level 9 or higher: Whirling Blades. Use it from level 41.',
      'Spirit gem from Ignagduk: Blasphemy. Switch it on at level 55.',
      'Level 3 support gems, in this order: Deadly Herald, Harmonic Remnants II, Fork, Excision, two Magnified Area II, Ritualistic Curse, Chaos Attunement.',
    ],
    act4: [
      'Blade Vortex: from the level 11 gem of the runic stone in Aggorat (Act 3), at level 41. Don’t have that one? Use the level 12 gem from the Blind Beast at level 46.',
      'Every other skill gem: raise Whirling Blades, then Blade Vortex.',
      'Level 4 support gems, in this order: two Rapid Attacks II, two Living Lightning II, Durability II, Abundant Remnants II, two Cooldown Recovery II, Efficiency II, Ricochet II.',
    ],
    act5: [
      'Level 14 gem from Elwynian: raise Whirling Blades.',
      'Next spirit gem: Convalescence. Switch it on at level 55.',
      'Level 5 support gems, in this order: Chain III, Remnant Resonance, Chaos Mastery, Execute III.',
    ],
    act6: ['Every better skill gem: raise Whirling Blades.'],
    maps: ['Dominus’ Grasp is a lineage support. Buy it at the Currency Exchange.', 'Next spirit gem: Withering Presence. Switch it on at level 79.', 'Next level 3 support gem: a third Magnified Area II.'],
  },
  picks: {
    source: DECAY,
    of: {
      a2b: ['30% increased Charm Charges gained'],
      a3b: ['25% increased Stun Threshold'],
      a4d: ['Tawhoa: +5% lightning resistance. Tasalio: +5% cold resistance. Ngamahu: +5% fire resistance', { fire: 5, cold: 5, light: 5 }],
      a4f: ['Kaom’s Lesson: 30% increased Armour, Evasion and Energy Shield'],
      a4g: ['30% increased Life recovery from flasks', undefined, POB],
      e9: PICK_OLROTH,
    },
  },
  spare: {
    act1: [
      skill('Raise Ethereal Knives, then Viper Strike. A + on the gem means you can. No +? Keep the gem until you have the level.'),
      spirit('Raise Jagged Edge. Don’t cut a second spirit skill: Act 1 gives Spirit for one.'),
      gold.act1,
    ],
    act2: [skill('Raise Ethereal Knives, then Viper Strike.'), spirit('Raise Jagged Edge.'), gold.act2],
    act3: [skill('Cut Whirling Blades first. Then raise Ethereal Knives.'), spirit('Keep one for Convalescence. Raise Jagged Edge with the rest.'), gold.act3],
    act4: [skill('Raise Whirling Blades, then Blade Vortex.'), spirit('Raise Blasphemy.'), gold.act4],
    act5: [skill('Raise Whirling Blades, then Blade Vortex.'), spirit('Raise Convalescence.'), gold.act5],
    act6: [{ what: 'Uncut gems', text: 'Raise Whirling Blades. Keep one spirit gem of level 4 or higher for Withering Presence at level 79.', source: SKILLS }, { what: 'Gold', text: 'Better daggers. Your tree never changes, so you need no gold for that.', source: LEVELING }],
    maps: [
      skill(['Raise Whirling Blades, then Blade Vortex.', 'Raise Despair up to level 16. Higher levels need more Intelligence than you have.', 'Sell the rest at the Currency Exchange.']),
      spirit(['Raise Blasphemy, Convalescence, then Withering Presence, up to level 16.', 'Sell the rest.']),
      gold.maps,
    ],
  },
  remnants: stones({
    act1: { tangle: 'Raise Ethereal Knives at level 6.', consort: 'Use it on your better dagger.', ramparts: 'Raise Viper Strike at level 14.', manor: 'Keep it for a white Skinning Knife at level 16.' },
    act2: { outskirts: 'Raise Jagged Edge.', gates: 'Keep it for Whirling Blades.', badlands: 'Keep it for Whirling Blades.' },
    act3: { waterways: 'Keep it for Blasphemy at level 55.', jungle: 'Cut the next support on your list.', crypts: 'Cut Whirling Blades. Have it already? Raise Ethereal Knives.', kopec: 'Keep it for Convalescence at level 55.', aggorat: 'Keep it. Cut Blade Vortex from it at level 41.' },
    act4: { kin: 'Use it on Whirling Blades.', kedge: 'Cut the next support on your list.', ngakanu: 'Use it on Whirling Blades.' },
  }),
  unlocks: { maps: [OLROTH, anoint('Doomsayer', 65, ['Liquid Paranoia', 'Diluted Liquid Guilt', 'Liquid Disgust'], '33 Exalted Orbs')] },
  bases: {
    act1: [
      ...daggers(['Level 1: any two daggers.', 'Level 5: Crone Knife (9 Dex, 8 Int).', 'Level 10: Simple Dagger (15 Dex, 11 Int).']),
      { what: 'Armour', text: 'Evasion or energy shield pieces, with life and resistances.', source: POB },
    ],
    act2: daggers(['Level 16: Skinning Knife (21 Dex, 16 Int).', 'Level 20: Moon Dagger (25 Dex, 19 Int).', 'Level 27: Engraved Knife (33 Dex, 24 Int).']),
    act3: daggers(['Level 33: Obsidian Dagger (39 Dex, 29 Int).', 'Level 39: Bloodletting Dagger (46 Dex, 33 Int).']),
    act4: daggers(['Main hand: Winter’s Bite, once you can pay.', 'Level 45: Mail Breaker (52 Dex, 37 Int).', 'Level 49: Phantom Kris (57 Dex, 40 Int).']),
    act5: daggers(['Level 54: Parrying Dagger (62 Dex, 44 Int).', 'Level 58: Charged Dirk (66 Dex, 47 Int).']),
    act6: daggers('Level 61: Cinquedea (69 Dex, 49 Int).'),
    maps: [
      ...daggers(['Main hand: Winter’s Bite.', 'Off hand, level 67: Hexed Blade (78 Dex, 57 Int).', 'Off hand, level 76: Spectral Kris (96 Dex, 76 Int).']),
      { what: 'Armour', text: 'Helmet Grinning Mask, body Austere Garb, gloves Secured Wraps, boots Daggerfoot Shoes.', source: GUIDE },
      { what: 'Jewellery', text: 'Solar Amulet, two Prismatic Rings, Fine Belt.', source: GUIDE },
    ],
  },
  missing: {
    act1: [{ what: 'A second dagger', text: ['Look for one at Renly.', 'None there? Gamble for one at Finn.'], source: NPCS }],
    act5: [{ what: 'A better weapon', text: ['Buy a dagger with Instant Buyout on the trade site.', 'Can’t pay? Gamble for one at Alva in the Ziggurat Encampment (Act 3).'], source: NPCS }],
  },
  orbs: {
    act1: [orb(LESSER, 'Keep', 'It is for Whirling Blades at level 41.'), orb(PRISM, 'Keep', 'It is for Whirling Blades at level 41.', LEVELING)],
    act2: [orb(LESSER, 'Keep', 'It is for Whirling Blades at level 41.'), orb(PRISM, 'Keep', 'It is for Whirling Blades at level 41.', LEVELING)],
    act3: [orb(LESSER, 'Use', 'On Whirling Blades, once you have cut it.'), orb(PRISM, 'Use', 'On Whirling Blades, once you have cut it.', LEVELING)],
    act4: [orb(LESSER, 'Use', 'On Blade Vortex.'), orb(GREATER, 'Use', 'On Whirling Blades.'), orb(PRISM, 'Use', 'On Whirling Blades up to 20% quality, then on Blade Vortex.', LEVELING)],
    act5: [orb(LESSER, 'Use', 'On Blasphemy, then Shroud.'), orb(GREATER, 'Use', 'On Blade Vortex.'), orb(PRISM, 'Use', 'On Blade Vortex.', LEVELING)],
    maps: [
      orb('Perfect Jeweller’s Orb', 'Use', 'On Whirling Blades, then Blade Vortex. Sell the rest.', GUIDE),
      orb(GREATER, 'Use', 'On Whirling Blades, then Blade Vortex. Sell the rest.', GUIDE),
      orb(LESSER, 'Use', 'On Blasphemy, then Shroud. Sell the rest.', GUIDE),
      orb(PRISM, 'Use', 'On Whirling Blades, Blade Vortex, then Despair. Sell the rest.', GUIDE),
    ],
  },
  keep: [KEEP],
  keepMaps: [KEEP, { what: 'Liquid Emotions', act: 'Keep', text: 'The ones for Doomsayer, listed under Unlock these. Sell every other one.', source: ANOINT }],
  farming: {
    'Act 1': [{ what: 'Weapon', text: 'You need two daggers. Check Renly at every new level, and look for a Crone Knife from level 5.', source: LEVELING }],
    'Act 5': [{ what: 'Weapon', text: 'No seller in Act 5 is known to sell daggers. Buy one on the trade site.', source: NPCS }],
  },
};
