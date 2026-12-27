// Warrior: what to do with spares, orbs, gems and quest rewards. Our own call for this build, from its gems and gear, unless a guide is named.
import type { BuildExtras, Source } from '../../lib/types.ts';
import { LEVELING, NPCS, OLROTH, PICK_OLROTH, POB, SKILLS, anoint, goldRows, orb, skill, spirit, stones } from './shared.ts';

const START: Source = ['https://conquestcapped.com/guides/path-of-exile-2/warrior-leveling/', 'Warrior leveling, 12 Dec'];
const PLANNER: Source = ['https://exilesbase.com/poe2/build/slam-titan-leveling-endgame-IgraqlOgZx', 'Warrior planner, 23 Dec'];
const RACKS: Source = ['https://conquestcapped.com/guides/path-of-exile-2/best-leveling-weapons/', 'Leveling weapons, 17 Dec'];
const gold = goldRows({ what: 'Gold', text: ['Buy a bigger two-handed mace from Renly: a Forge Maul at level 11.', 'Buy Greater flasks from Una at level 10.', 'Buy boots with movement speed.'], source: START }, 'A better mace.');
const KEEP = { what: 'Hrimnor’s Hymn, Thrillsteel, Ryslatha’s Coil, Tidebreaker, Heart of the Well, Headhunter, Mageblood', act: 'Keep', text: 'In your stash. Your build uses them.', source: START };
const mace = (text: string | string[]) => [{ what: 'Weapon', text, source: POB }];

export const warrior: BuildExtras = {
  cuts: {
    act1: [
      'First two Uncut Skill Gems: Rolling Slam and Boneshatter.',
      'First Uncut Skill Gem of level 3 or higher: Infernal Cry.',
      'Spirit gem from the King in the Mists: Herald of Ash.',
      'Level 5 gem from Leitis: Perfect Strike. Cut it at level 14.',
      'Uncut Support Gems, in this order: Fist of War I, Rage I, Tireless, Magnified Area I, Window of Opportunity I.',
    ],
    act2: [
      'Level 5 gem from Zarka (Vastiri Outskirts): raise Perfect Strike.',
      'Level 7 gem from Zarka (The Halani Gates): Earthshatter. Cut it at level 22.',
      'Next Uncut Skill Gem of level 7 or higher: Leap Slam.',
      'Spirit gem from The Lost City: raise Herald of Ash.',
      'Level 1 support gems, in this order: Fire Attunement, Concentrated Area, a second Fire Attunement. The second one replaces Magnified Area I at level 22.',
      'Level 2 support gems, in this order: Raging Cry, Aftershock I, Elemental Armament II.',
    ],
    act3: [
      'Level 9 gem from Rootdredge: Sunder. Cut it at level 31. It replaces Rolling Slam.',
      'Your next Uncut Skill Gem of level 9 or higher: Forge Hammer.',
      'Spirit gem from Ignagduk: Overwhelming Presence.',
      'Next level 1 support gem: Rapid Attacks I. Put it in Sunder.',
      'Level 3 support gems, in this order: Magnified Area II, Prolonged Duration II, Immolate. They are for the level 65 setup.',
    ],
    act4: [
      'Level 12 gem from the Blind Beast: raise Sunder.',
      'Level 13 gem from Tujen: Ancestral Cry. Keep it uncut until level 52.',
      'Level 4 support gems, in this order: Aftershock II, Heavy Swing, Rapid Attacks II. All three go in Sunder.',
    ],
    act5: [
      'Level 14 gem from Elwynian: raise Sunder.',
      'Level 5 support gems, in this order: Fist of War III for Sunder, then Heft, Rageforged II, Seismic Upheaval, Defy II for the level 65 setup.',
    ],
    act6: ['Every better skill gem: raise Sunder.', 'Spirit gem of level 14 or higher: Berserk. Switch it on at level 65.'],
  },
  picks: {
    source: START,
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
      skill('Raise Rolling Slam, then Boneshatter. A + on the gem means you can. No +? Keep the gem until you have the level.'),
      spirit('Raise Herald of Ash. Don’t cut a second spirit skill: Act 1 gives Spirit for one.'),
      gold.act1,
    ],
    act2: [skill('Raise Rolling Slam, then Earthshatter.'), spirit('Raise Herald of Ash.'), gold.act2],
    act3: [skill('Raise Sunder, then Forge Hammer, then Earthshatter.'), spirit('Raise Overwhelming Presence, then Herald of Ash.'), gold.act3],
    act4: [skill('Raise Sunder, then Forge Hammer.'), spirit('Raise Herald of Ash.'), gold.act4],
    act5: [skill('Raise Sunder, then Earthshatter.'), spirit('Raise Herald of Ash.'), gold.act5],
    act6: [{ what: 'Uncut gems', text: 'Raise Sunder. Keep one spirit gem of level 14 or higher for Berserk.', source: SKILLS }, { what: 'Gold', text: 'A better mace.', source: LEVELING }],
    maps: [
      skill(['Raise Sunder, Forge Hammer, Earthshatter, then Ancestral Cry.', 'Sell the rest at the Currency Exchange.']),
      spirit(['Cut Berserk if you miss it.', 'Raise Herald of Ash, Overwhelming Presence, then Berserk.', 'Sell the rest.']),
      gold.maps,
    ],
  },
  remnants: stones({
    act1: { tangle: 'Cut Infernal Cry at level 6. Have it already? Raise Rolling Slam.', consort: 'Use it on your mace.', ramparts: 'Cut Perfect Strike at level 14. Have it already? Raise Rolling Slam.', manor: 'Keep it for a white Studded Greatclub at level 16.' },
    act2: { outskirts: 'Raise Herald of Ash.', gates: 'Keep it for Sunder.', badlands: 'Keep it for Sunder.' },
    act3: {
      waterways: 'Cut Overwhelming Presence at level 26. Have it already? Raise Herald of Ash.', jungle: 'Cut the next support on your list.', crypts: 'Cut Forge Hammer at level 31. You have no Sunder gem yet? Cut Sunder first.',
      kopec: 'Raise Herald of Ash.', aggorat: 'Raise Sunder.',
    },
    act4: { kin: 'Use it on Sunder. At 20% already? Use it on Earthshatter.', kedge: 'Cut the next support on your list.', ngakanu: 'Use it on Sunder.' },
  }),
  unlocks: { maps: [OLROTH, anoint('Honed Blade', 65, ['Diluted Liquid Guilt', 'Liquid Disgust', 'Diluted Liquid Ire'], '24 Exalted Orbs')] },
  bases: {
    act1: [...mace(['Level 1: Felled Greatclub.', 'Level 4: Oak Greathammer (11 Str).', 'Level 11: Forge Maul (23 Str).']), { what: 'Armour', text: 'Armour pieces with life and resistances.', source: POB }],
    act2: mace(['Level 16: Studded Greatclub (31 Str).', 'Level 22: Cultist Greathammer (41 Str).', 'Level 28: Temple Maul (52 Str).']),
    act3: mace(['Level 33: Leaden Greathammer (60 Str).', 'Level 38: Crumbling Maul (68 Str).']),
    act4: mace('Level 45: Pointed Maul (80 Str).'),
    act5: mace('Level 54: Greatmace (96 Str).'),
    act6: mace('Level 61: Giant Maul (108 Str).'),
    maps: [
      ...mace(['Level 61: Giant Maul (108 Str).', 'Level 70: Aberrant Sledge (163 Str).', 'Level 77: Massive Greathammer (163 Str).', 'Your passives give 120 Strength at level 70 and 135 at 77. Get the rest from belt and rings.']),
      { what: 'Amulet', text: 'Stellar Amulet. It gives all three attributes, which your supports need.', source: POB },
      { what: 'Runes', text: ['Mace: Greater Iron Rune.', 'You can’t take a rune out, so wait for gear you will keep.'], source: POB },
    ],
  },
  missing: {
    act5: [{ what: 'A better weapon', text: ['Check Cedrus after every level-up.', 'Cedrus has nothing better? Buy a two-handed mace with Instant Buyout on the trade site.'], source: NPCS }],
  },
  orbs: {
    act1: [orb('Lesser Jeweller’s Orb', 'Keep', 'It is for Sunder at level 31.'), orb('Gemcutter’s Prism', 'Keep', 'It is for Sunder at level 31.', LEVELING)],
    act2: [orb('Lesser Jeweller’s Orb', 'Keep', 'It is for Sunder at level 31.'), orb('Gemcutter’s Prism', 'Keep', 'It is for Sunder at level 31.', LEVELING)],
    act3: [orb('Lesser Jeweller’s Orb', 'Use', 'On Sunder, then put Rapid Attacks I in the third socket. Keep any more for Forge Hammer.'), orb('Gemcutter’s Prism', 'Use', 'On Sunder, up to 20% quality.', LEVELING)],
    act4: [
      orb('Lesser Jeweller’s Orb', 'Use', 'On Forge Hammer, then Earthshatter.'), orb('Greater Jeweller’s Orb', 'Use', 'On Sunder, then put Heavy Swing in the fourth socket.'),
      orb('Gemcutter’s Prism', 'Use', 'On Sunder, then Earthshatter.', LEVELING),
    ],
    act5: [orb('Greater Jeweller’s Orb', 'Use', 'On Earthshatter.'), orb('Gemcutter’s Prism', 'Use', 'On Forge Hammer.', LEVELING)],
    maps: [
      orb('Perfect Jeweller’s Orb', 'Use', 'On Sunder, then Forge Hammer. Sell the rest.', PLANNER),
      orb('Greater Jeweller’s Orb', 'Use', 'On Earthshatter, Forge Hammer, Infernal Cry, then Ancestral Cry. Sell the rest.', PLANNER),
      orb('Lesser Jeweller’s Orb', 'Use', 'On Infernal Cry, Ancestral Cry, then Herald of Ash. Sell the rest.', PLANNER),
      orb('Gemcutter’s Prism', 'Use', 'On Sunder, Earthshatter, Forge Hammer, then Herald of Ash. Sell the rest.', PLANNER),
    ],
  },
  keep: [KEEP],
  keepMaps: [KEEP, { what: 'Liquid Emotions', act: 'Keep', text: 'The ones for Honed Blade, listed under Unlock these. Sell every other one.', source: PLANNER }],
  farming: {
    'Act 1': [{ what: 'Weapon', text: 'Check Renly for a two-handed mace at every new level. At level 11 buy a Forge Maul.', source: RACKS }],
  },
};
