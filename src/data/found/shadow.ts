// Shadow: what to do with every kind of weapon, off-hand, armour and jewellery it finds. Traps to level 64, a bow from 65.
import type { ItemPlan, Source } from '../../lib/types.ts';
import { DATA, DUEL_GUIDE, never, skip, wear } from './shared.ts';

const GUIDE: Source = ['https://conquestcapped.com/guides/path-of-exile-2/gas-arrow-infiltrator-build/', 'Gas Arrow guide, 16 Dec'];
const PLANNER: Source = ['https://exilesbase.com/poe2/build/gas-arrow-shadow-fFHAs3PnWT', 'Gas Arrow by Fubgun, 25 Dec'];
const TRAPS: Source = ['https://exilesbase.com/poe2/build/shadow-leveling-qLRmz9bcHS', 'Trap leveling by Fubgun, 23 Dec'];
const PRICE: Source = ['https://www.poe2way.com/db/unique/the-flame-of-hope/en', 'Price, 25 Dec'];
const NO_USE = 'Your skills need a trap weapon, or a bow from level 65.';
const NO_HAND = 'Traps take both hands, and later your off-hand is the quiver.';
const NO_STR = 'You have almost no Strength.';
const stashFor = (who: string) => `Don’t socket for it. Stash a good one for your ${who}.`;
/** Something to use from now on. That it is worth it is our own call, from its stats, unless a guide is named. */
const use = (name: string, call: string, why: string, sources = [DATA]) => ({ name, verdict: 'use' as const, call, why, derived: 'using it, from its stats.', sources });
const no = (name: string, call: string, why: string, sources = [DATA]) => ({ name, verdict: 'no' as const, call, why, sources });

export const SHADOW: ItemPlan[] = [
  {
    type: 'Trap', verdict: 'until', level: 64, call: 'Equip the one with the most physical damage, up to level 64. Sell it once you play the bow.', why: 'Your traps hit with its damage.', sources: [TRAPS],
  },
  {
    type: 'Dagger', verdict: 'own', call: 'Put any one in weapon set II for Shroud. From level 65 put two there, with the most Intelligence.', why: 'Shroud needs a dagger. Later your curse needs the Intelligence.', sources: [TRAPS, PLANNER],
    named: [
      { ...wear('Seske\'s Spoon', 64, 'Put it in weapon set II from level 5, up to level 64.', 'Shroud needs a dagger, and any will do.') },
      ...['Winter\'s Bite', 'Viper\'s Pledge', 'Belmund\'s Bane'].map((name) => no(name, 'Don’t use it. Sell it.', 'Your dagger only has to be there. Later you need Intelligence on it.')),
    ],
  },
  {
    type: 'Bow', verdict: 'later', level: 65, call: 'Only The Flame of Hope, from level 65. Sell every other bow.', why: 'It turns your damage into fire and gives you Blazing Vortex.', sources: [PLANNER, GUIDE],
    named: [
      { ...use('The Flame of Hope', 'Never sell it. Use it from level 65.', 'It is the core item of your build. It cost about 30 Exalted Orbs on 25 Dec.'), derived: undefined, sources: [PLANNER, PRICE] },
      ...['Quill Rain', 'Splinterheart', 'Doomfletch', 'Lioneye\'s Glare', 'Periphery', 'Slivertongue'].map((name) => no(name, 'Don’t use it. Stash it for your Ranger.', 'It doesn’t light your gas.')),
      ...['Widowhail', 'Ironbound', 'Death\'s Harp', 'Fairgraves\' Curse', 'Windripper', 'Voltaxic Rift'].map((name) => no(name, 'Don’t use it. Disenchant it.', 'It doesn’t light your gas.')),
    ],
  },
  {
    type: 'Quiver', verdict: 'later', level: 65, call: 'Before level 65, sell it. From level 65 wear the one with the most flat fire or physical damage.', why: 'Traps don’t use a quiver.', sources: [PLANNER, GUIDE],
    named: [
      no('Asphyxia\'s Wrath', 'Don’t use it. Stash it for your Ranger.', 'It is built for cold damage.'),
      no('Drillneck', 'Don’t use it. Sell it.', 'A rare quiver with flat fire damage is the first choice of your guide.', [GUIDE]),
      ...['Murkshaft', 'The Lethal Draw', 'Rearguard'].map((name) => no(name, 'Don’t use it. Stash it for your Monk.', 'It is better on your Monk.')),
      ...['Blackgleam', 'Spinehail', 'The Thaumic Draw', 'Beyond Reach', 'Cadiro\'s Gambit'].map((name) => no(name, 'Don’t use it. Disenchant it.', 'It doesn’t help Gas Arrow enough.')),
    ],
  },
  skip('One Hand Mace', stashFor('Druid'), NO_USE),
  skip('Two Hand Mace', stashFor('Warrior'), NO_USE),
  skip('Two Hand Sword', stashFor('Duelist'), NO_USE),
  { ...skip('One Hand Sword', 'Don’t socket for it. Disenchant or sell it.', NO_USE), named: [no('Greentusk', 'Never sell it. Stash it for your Duelist, who needs two.', 'It is the core item of that build.', [DUEL_GUIDE])] },
  ...['Sceptre', 'Staff', 'Talisman'].map((type) => skip(type, stashFor('Druid'), NO_USE)),
  skip('Crossbow', stashFor('Mercenary'), NO_USE),
  { ...skip('Wand', 'Don’t socket for it. Disenchant or sell it.', NO_USE), named: [no('Lifesprig', 'Don’t use it. Stash it for your Druid.', 'It makes spells stronger, and your damage is not spells.')] },
  ...['Spear', 'Quarterstaff'].map((type) => skip(type, 'Don’t socket for it. Disenchant or sell it.', NO_USE)),
  ...['Buckler', 'Crest Shield', 'Targe', 'Tower Shield'].map((type) => skip(type, 'Don’t use it. Salvage or sell it.', NO_HAND)),
  skip('Focus', 'Don’t use it. Stash a good one for your Druid.', NO_HAND),
  // Things to wear
  {
    type: 'Evasion', verdict: 'use', call: 'Wear the piece with more life and resistances.', why: 'Your passives raise evasion, and your Dexterity fits it at every level.', sources: [PLANNER, DATA],
    named: [
      wear('Foxshade', 15, 'Wear it until level 15.', 'Movement speed at full life, and Dexterity.'),
      wear('Goldrim', 40, 'Wear it from level 10 to 40.', 'It gives 25 to 35% to all elemental resistances.'),
      wear('Sands of Silk', 45, 'Wear it from level 18 to 45.', 'Your traps come back faster, and it has Dexterity and Intelligence.'),
      wear('Seven-League Step', 64, 'Wear it as soon as you find it, up to level 64.', '40% movement speed, and it needs no attributes.'),
      wear('The Rat Cage', 64, 'Wear it from level 48 to 64.', '300 life.'),
      use('Alpha\'s Howl', 'Wear it from level 65, when you have the 86 Dexterity it needs.', '60 Spirit: Ghost Dance runs without a special amulet.'),
    ],
  },
  {
    type: 'Evasion + Energy Shield', verdict: 'until', level: 64, call: 'Wear it up to level 64 when it has more life and resistances. At level 65 change to evasion.', why: 'It needs Intelligence, and the tree at 65 gives you little.',
    derived: 'the level, from the attributes in your passive order.', sources: [DATA],
    named: [
      wear('Nightwalker', 30, 'Wear it from level 5 to 30.', 'Movement speed, and more damage out of stealth.'),
      never('Plaguefinger', 'It stops your freeze, and your traps live from it.'),
      no('Gloomform', 'Don’t wear it. Sell it.', 'It doesn’t help your traps enough.'),
    ],
  },
  { ...skip('Energy Shield', 'Don’t wear it. Sell it.', 'It asks for too much Intelligence.'), named: [
    wear('Wanderlust', 64, 'Wear it from level 15 to 64, unless you have boots with 25% movement speed.', '20% movement speed, and nothing slows you.'),
  ] },
  { ...skip('Armour', 'Don’t wear it. Keep one with life and two resistances in the stash for your Duelist.', NO_STR), named: [
    { ...use('Birth of Fury', 'Never sell it. Wear it from level 65.', 'Its burning footprints light your gas.'), derived: undefined, sources: [PLANNER, GUIDE] },
  ] },
  { ...skip('Armour + Evasion', 'Don’t wear it. Sell it.', NO_STR), named: [
    wear('Greymake', 19, 'Wear it from level 5 to 19.', '30 to 50 of every attribute, minus your level. That is Strength for red supports.'),
    no('Pragmatism', 'Don’t wear it. Sell it.', 'It needs 67 Strength.'),
  ] },
  { ...skip('Armour + Energy Shield', 'Don’t wear it. Keep one with life and two resistances in the stash for your Druid.', NO_STR), named: [
    wear('Crown of the Victor', 30, 'Wear it from level 5 to 30.', '+1 to all your skills, and life and mana for each kill.'),
    no('Enfolding Dawn', 'Don’t wear it. Sell it.', 'It takes the mana your Intelligence gives.'),
  ] },
  skip('Armour + Evasion + Energy Shield', 'Don’t wear it. Sell it.', NO_STR),
  {
    type: 'Ring', verdict: 'use', call: 'Wear the one with more of the stats below.', why: 'Rings need no attributes.', sources: [TRAPS, PLANNER],
    named: [
      wear('Blackheart', 19, 'Wear it until level 19.', 'It adds damage to your attacks, and traps are attacks.'),
      use('Death Rush', 'Wear one from level 26.', 'Each kill gives you Onslaught, which makes everything faster.'),
      never('Original Sin', 'It turns your cold and fire damage into chaos.'),
    ],
  },
  {
    type: 'Amulet', verdict: 'use', call: 'Wear the one with more of the stats below.', why: 'Amulets need no attributes.', sources: [PLANNER, DATA],
    named: [use('Astramentis', 'Wear it from level 24, and keep it after level 65.', '50 to 100 to all attributes: that covers all your supports.')],
  },
  {
    type: 'Belt', verdict: 'use', call: 'Wear the one with more life and resistance.', why: 'Belts need no attributes.', sources: [PLANNER],
    named: [
      wear('Birthright Buckle', 40, 'Wear it from level 14 to 40.', 'Your flasks get more charges, and heal at once when you are low.'),
      use('Headhunter', 'Never sell it. Wear it from level 50.', 'The luxury belt of your build. It costs about 285 Divine Orbs.', [PLANNER]),
    ],
  },
];
