// Shadow: what to do with spares, orbs, gems and quest rewards. Our own call for this build, from its gems and gear, unless a guide is named.
import type { BuildExtras, Source } from '../../lib/types.ts';
import { LEVELING, NPCS, OLROTH, PICK_OLROTH, POB, SKILLS, anoint, goldRows, orb, skill, spirit, stones } from './shared.ts';

const GUIDE: Source = ['https://conquestcapped.com/guides/path-of-exile-2/gas-arrow-infiltrator-build/', 'Gas Arrow guide, 16 Dec'];
const PLANNER: Source = ['https://exilesbase.com/poe2/build/gas-arrow-shadow-fFHAs3PnWT', 'Gas Arrow by Fubgun, 25 Dec'];
const TRAPS: Source = ['https://exilesbase.com/poe2/build/shadow-leveling-qLRmz9bcHS', 'Trap leveling by Fubgun, 23 Dec'];
const START: Source = ['https://conquestcapped.com/guides/path-of-exile-2/shadow-leveling/', 'Shadow leveling, 12 Dec'];
const EMOTIONS: Source = ['https://conquestcapped.com/guides/path-of-exile-2/liquid-emotions/', 'Liquid Emotions, 13 Dec'];

const gold = goldRows({ what: 'Gold', text: ['Buy a trap with more damage at levels 5 and 11.', 'Buy Greater flasks from Una at level 10.', 'Buy boots with movement speed.'], source: LEVELING }, 'A better trap.');
const SAVE = { what: 'Gold', text: 'Save it. The change at level 65 costs about 200,000.', source: LEVELING };
const KEEP = { what: 'The Flame of Hope, Birth of Fury, Sands of Silk, Goldrim, Seske’s Spoon, Astramentis, Headhunter', act: 'Keep', text: 'In your stash. Your build uses them.', source: PLANNER };
const trap = (text: string | string[]) => [{ what: 'Weapon', text, source: POB }];
const PRISM = 'Gemcutter’s Prism', LESSER = 'Lesser Jeweller’s Orb', GREATER = 'Greater Jeweller’s Orb';
const BETTER_TRAP = (who: string) => [{ what: 'A better weapon', text: ['Look for a trap at the town’s weapon seller.', `None there? ${who}`], source: NPCS }];

export const shadow: BuildExtras = {
  cuts: {
    act1: [
      'First two Uncut Skill Gems: Freezing Trap and Shroud.',
      'Third Uncut Skill Gem: Viper Strike, until level 6.',
      'Uncut Skill Gem from the Brambleghast: Frost Bomb.',
      'First Uncut Skill Gem of level 3 or higher: Concussive Trap. Cut it at level 6.',
      'Spirit gem from the King in the Mists: Herald of Ice.',
      'Level 5 gem from Leitis: raise Concussive Trap at level 14.',
      'Uncut Support Gems, in this order: Ice Bite I, Concentrated Area, Elemental Armament I, Rearm I, Conceal, Magnified Area I.',
    ],
    act2: [
      'Level 5 gem from Zarka (Vastiri Outskirts): raise Concussive Trap.',
      'Level 7 gem from Zarka (The Halani Gates): Freezing Mark. Cut it at level 22.',
      'Spirit gem from The Lost City: raise Herald of Ice.',
      'Level 1 support gems, in this order: Deep Freeze for Freezing Trap, a second Concentrated Area for Shrapnel Trap.',
      'Level 2 support gems, in this order: Elemental Armament II for Concussive Trap, Potent Exposure for Frost Bomb, Chain II for Dart Traps.',
    ],
    act3: [
      'Level 9 gem from Rootdredge: raise Concussive Trap.',
      'Spirit gem from Ignagduk: Scrap Collector.',
      'Keep one skill gem of level 7 or higher uncut. It is for Elemental Weakness at level 65.',
      'Level 3 support gems, in this order: Ice Bite II, Elemental Focus, Eternal Mark, Chaos Attunement, Magnified Area II, Fork.',
    ],
    act4: [
      'Null Trap: from the level 11 gem of the runic stone in Aggorat (Act 3), at level 41. Don’t have that one? Use the level 12 gem from the Blind Beast at level 46.',
      'Every other skill gem: raise Concussive Trap, then Null Trap.',
      'Next level 2 support gems: a second Elemental Armament II for Freezing Trap, then Brutality II for Shrapnel Trap.',
      'Level 4 support gems, in this order: two Cooldown Recovery II, Rapid Attacks II, Durability II, Efficiency II. They are for level 65.',
    ],
    act5: [
      'Spirit from the Gemcrust Skull: cut Wind Dancer and switch it on.',
      'Level 14 gem from Elwynian: keep it for Gas Arrow at level 65.',
      'Level 5 support gems, in this order: Rearm II for Null Trap, Fire Mastery, Heightened Curse. The last two are for level 65.',
    ],
    act6: [
      'Keep a spirit gem of level 8 or higher for Projected Mirage at level 65.',
      'Next level 3 support gems, in this order: two Heavy Projectiles II, two Prolonged Duration II, Knockback. They are for level 65.',
      'Next level 1 support gem: Fire Attunement.',
    ],
    maps: ['Support gems for level 77, in this order: Longshot II, Cursed Ground, a second Magnified Area II, Remnant Potency.', 'Support gems for level 90: Abundant Remnants II, Harmonic Remnants II.'],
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
      skill('Raise Freezing Trap, then Concussive Trap. A + on the gem means you can. No +? Keep the gem until you have the level.'),
      spirit('Raise Herald of Ice. Don’t cut a second spirit skill: Act 1 gives Spirit for one.'),
      gold.act1,
    ],
    act2: [skill('Raise Concussive Trap, then Freezing Trap.'), spirit('Raise Herald of Ice.'), gold.act2],
    act3: [skill('Raise Concussive Trap, then Freezing Trap.'), spirit('Raise Herald of Ice, then Scrap Collector.'), gold.act3],
    act4: [skill('Raise Concussive Trap, then Null Trap.'), spirit('Raise Scrap Collector, then Herald of Ice.'), { what: 'Gold', text: ['Level 46: boots with 25% movement speed.', 'Level 50: Transcendent flasks.', 'Then stop gambling. Save for level 65: about 200,000.'], source: LEVELING }],
    act5: [skill('Raise Concussive Trap, then Freezing Trap.'), spirit('Raise Wind Dancer, then Herald of Ice.'), SAVE],
    act6: [{ what: 'Uncut gems', text: ['Keep your best skill gem for Gas Arrow at level 65: level 13 or higher.', 'Keep one spirit gem of level 8 or higher for Projected Mirage.', 'Raise Concussive Trap with the rest.'], source: SKILLS }, SAVE],
    maps: [
      skill(['Raise Gas Arrow as far as your Dexterity allows.', 'Then Frost Bomb and Elemental Weakness, as far as your Intelligence allows.', 'Sell the rest at the Currency Exchange.']),
      spirit(['Cut Projected Mirage from one of level 8 or higher.', 'Raise it, then Wind Dancer.', 'Sell the rest.']),
      { ...gold.maps, text: ['Have 200,000 ready for the change at level 65.', ...gold.maps.text] },
    ],
  },
  remnants: stones({
    act1: { tangle: 'Cut Concussive Trap at level 6.', consort: 'Use it on your trap.', ramparts: 'Raise Concussive Trap at level 14.', manor: 'Keep it for a white Urn Trap at level 16.' },
    act2: { outskirts: 'Raise Herald of Ice.', gates: 'Use it on Concussive Trap.', badlands: 'Use it on Concussive Trap. Elemental Focus goes in the third socket in Act 3.' },
    act3: { waterways: 'Cut Scrap Collector. Have it already? Raise Herald of Ice.', jungle: 'Cut the next support on your list.', crypts: 'Raise Concussive Trap.', kopec: 'Keep it for Projected Mirage at level 65.', aggorat: 'Keep it. Cut Null Trap from it at level 41.' },
    act4: { kin: 'Keep it for Gas Arrow at level 65.', kedge: 'Cut the next support on your list.', ngakanu: 'Keep it for Gas Arrow at level 65.' },
  }),
  unlocks: {
    act6: [{ what: 'Get ready for level 65', text: ['Keep the 2 points of your 3rd Ascendancy unspent.', 'Save 200,000 gold: about 176,000 for the tree and 18,000 for The Lord’s Labyrinth.', 'Keep a level 13 skill gem, a level 8 spirit gem and the support gems on your cut list.', 'Save about 40 Exalted Orbs for the bow and the boots.'], source: PLANNER }],
    maps: [
      {
        what: 'The change to Gas Arrow, at level 65', source: PLANNER,
        text: [
          'Buy The Flame of Hope and Birth of Fury with Instant Buyout. Can’t pay yet? Keep playing traps, and do the rest only when you have both.',
          'Refund the passives the Tree tab marks at level 65, and The Lord’s Labyrinth.',
          'Take the new passives in the order of the Tree tab. They give the Dexterity for the bow and the Strength for the boots.',
          'Take Target: Cadigan’s Forge and choose Remnants of Kalguur. Have your 3rd Ascendancy? Take The Grand Heist too, and choose Cadigan’s Masterwork.',
          'Equip the bow, a quiver and the boots. Put two daggers with Intelligence in weapon set II.',
          'Cut Gas Arrow, Elemental Weakness and Projected Mirage. Put Gas Arrow inside Projected Mirage.',
          'Sell your trap weapon.',
        ],
      },
      anoint('Honed Blade', 65, ['Diluted Liquid Guilt', 'Liquid Disgust', 'Diluted Liquid Ire'], '24 Exalted Orbs'),
      {
        what: 'Blind everything you hit, at level 77', source: EMOTIONS,
        text: [
          'Put a Ruby and a Sapphire in two jewel sockets. The Jewels card says which.',
          'Buy an Emerald with “Blind Enemies on Hit while you have a Ruby and a Sapphire socketed in your tree” on the trade site.',
          'None for sale? Buy Potent Liquid Melancholy at the Currency Exchange and use it on a yellow Emerald. It takes away one random line and adds this one.',
          'Put the Emerald in a third socket.',
        ],
      },
      OLROTH,
    ],
  },
  bases: {
    act1: [
      ...trap(['Level 1: Basket Trap.', 'Level 5: Clay Trap (9 Dex, 9 Int).', 'Level 11: Clamping Trap (14 Dex, 14 Int).']),
      { what: 'Weapon set II', text: 'Any dagger. Level 5: Crone Knife.', source: POB },
      { what: 'Armour', text: 'Evasion pieces, or evasion and energy shield, with life and resistances.', source: POB },
    ],
    act2: trap(['Level 16: Urn Trap (19 Dex, 19 Int).', 'Level 21: Brazier Trap (23 Dex, 23 Int).', 'Level 26: Bladed Trap (28 Dex, 28 Int).']),
    act3: trap(['Level 33: Spike Trap (34 Dex, 34 Int).', 'Level 38: Conduit Trap (39 Dex, 39 Int).']),
    act4: trap('Level 45: Snare Trap (45 Dex, 45 Int).'),
    act5: trap('Level 48: Lead Trap (48 Dex, 48 Int).'),
    act6: trap('Level 57: Clockwork Trap (56 Dex, 56 Int). It throws one more time. Your passives give 51 Intelligence, so get 5 from gear.'),
    maps: [
      ...trap('The Flame of Hope (89 Dex). You never change it.'),
      { what: 'Quiver', text: 'Any base with flat fire or physical damage.', source: PLANNER },
      { what: 'Armour', text: 'Evasion pieces, the highest your Dexterity allows. The boots are Birth of Fury.', source: POB },
    ],
  },
  missing: {
    act1: BETTER_TRAP('Gamble for one at Finn.'),
    act3: BETTER_TRAP('Gamble for one at Alva.'),
    act5: [{ what: 'A better weapon', text: ['Buy a trap with Instant Buyout on the trade site.', 'Don’t spend gold on gambling now: you need it at level 65.'], source: NPCS }],
    maps: [{ what: 'The Flame of Hope or Birth of Fury', text: ['Sell your spare orbs and gems at the Currency Exchange.', 'Buy both with Instant Buyout.', 'Until then keep playing traps with your old tree.'], source: GUIDE }],
  },
  orbs: {
    act1: [orb(LESSER, 'Keep', 'It is for Concussive Trap.'), orb(PRISM, 'Keep', 'It is for Concussive Trap.', LEVELING)],
    act2: [orb(LESSER, 'Use', 'On Concussive Trap. Its third support comes in Act 3.'), orb(PRISM, 'Use', 'On Concussive Trap, up to 20% quality.', LEVELING)],
    act3: [orb(LESSER, 'Keep', 'It is for Null Trap at level 41, then Freezing Trap.'), orb(PRISM, 'Use', 'On Concussive Trap up to 20% quality, then on Freezing Trap.', LEVELING)],
    act4: [orb(LESSER, 'Use', 'On Null Trap, then Freezing Trap. Keep the next ones for level 65.'), orb(GREATER, 'Keep', 'It is for Gas Arrow at level 65.'), orb(PRISM, 'Keep', 'It is for Gas Arrow at level 65.', LEVELING)],
    act5: [orb(LESSER, 'Keep', 'It is for your bow skills at level 65.'), orb(GREATER, 'Keep', 'It is for Gas Arrow at level 65.'), orb(PRISM, 'Keep', 'It is for Gas Arrow at level 65.', LEVELING)],
    maps: [
      orb('Perfect Jeweller’s Orb', 'Use', 'On Gas Arrow at level 77. Then on Projected Mirage. Sell the rest.', PLANNER),
      orb(GREATER, 'Use', 'On Gas Arrow, Projected Mirage, then Elemental Weakness. Sell the rest.', PLANNER),
      orb(LESSER, 'Use', 'On Gas Arrow, Projected Mirage, Elemental Weakness, then Frost Bomb. Sell the rest.', PLANNER),
      orb(PRISM, 'Use', 'On Gas Arrow, then Projected Mirage. Sell the rest.', PLANNER),
    ],
  },
  keep: [KEEP],
  keepMaps: [KEEP, { what: 'Liquid Emotions', act: 'Keep', text: 'The ones for Honed Blade, and Potent Liquid Melancholy for your Emerald. Sell every other one.', source: EMOTIONS }],
  farming: {
    'Act 1': [{ what: 'Weapon', text: 'Look for a Clay Trap at level 5 and a Clamping Trap at level 11. Your traps hit with its damage.', source: TRAPS }],
    'Act 5': [{ what: 'Weapon', text: 'No seller in Act 5 is known to sell traps. Buy one on the trade site.', source: NPCS }],
  },
};
