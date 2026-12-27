// Whirling Blades Monk: what to do with every kind of weapon, off-hand, armour and jewellery it finds.
import type { ItemPlan, Source } from '../../lib/types.ts';
import { DATA, DUEL_GUIDE, never, skip, wear } from './shared.ts';

const GUIDE: Source = ['https://rankedboost.com/path-of-exile-2/builds/whirling-blades-acolyte-of-chayula/', 'Whirling Blades guide, 21 Dec'];
const DECAY: Source = ['https://conquestcapped.com/guides/path-of-exile-2/acolyte-of-decay-build/', 'Acolyte of Decay guide, 15 Dec'];
const NO_USE = 'Your skills need daggers.';
const NO_HAND = 'Your two daggers fill both hands.';
const NO_STR = 'You have almost no Strength.';
const stashFor = (who: string) => `Don’t socket for it. Stash a good one for your ${who}.`;
/** Something to use from now on. That it is worth it is our own call, from its stats. */
const use = (name: string, call: string, why: string, sources = [DATA]) => ({ name, verdict: 'use' as const, call, why, derived: 'using it, from its stats.', sources });
const no = (name: string, call: string, why: string, sources = [DATA]) => ({ name, verdict: 'no' as const, call, why, sources });

export const MONK_BLADES: ItemPlan[] = [
  {
    type: 'Dagger', verdict: 'own', call: 'Equip it when Whirling Blades shows more damage with it than with your off-hand dagger. Before level 41 look at Ethereal Knives, and compare both hands.', why: 'Same skills, so nothing to change.', sources: [GUIDE, DATA],
    named: [
      { ...use('Winter\'s Bite', 'Never sell it. Put it in your main hand from level 41, and stash it before that.', 'It freezes each enemy and impales it 5 times. Your guide builds on that.'), derived: undefined, sources: [GUIDE, DATA] },
      wear('Seske\'s Spoon', 20, 'Use it from level 5 to 20.', 'Physical damage, and mana for critical kills.'),
      use('Viper\'s Pledge', 'Put it in your off hand from level 39, when it shows more damage there.', 'Your main hand is for Winter’s Bite.'),
      no('Belmund\'s Bane', 'Don’t use it. Sell it: it cost about 67 Divine Orbs on 15 Dec.', 'Winter’s Bite and a rare dagger are what your setup needs.', [DECAY]),
    ],
  },
  { type: 'Quarterstaff', verdict: 'until', level: 5, call: 'Use your first one until you hold two daggers. Disenchant or sell every other one.', why: NO_USE, derived: 'the level: daggers of that level drop from then on.', sources: [DATA] },
  skip('Bow', stashFor('Ranger'), NO_USE),
  skip('Quiver', 'Don’t use it. Stash a good one for your Ranger.', 'It only works with a bow.'),
  skip('One Hand Mace', stashFor('Druid'), NO_USE),
  skip('Two Hand Mace', stashFor('Warrior'), NO_USE),
  skip('Two Hand Sword', stashFor('Duelist'), NO_USE),
  { ...skip('One Hand Sword', 'Don’t socket for it. Disenchant or sell it.', NO_USE), named: [
    no('Greentusk', 'Never sell it. Stash it for your Duelist, who needs two.', 'It is the core item of that build.', [DUEL_GUIDE]),
    no('Benevolence', 'Don’t use it. Sell it: it cost about 7 Divine Orbs on 15 Dec.', 'Only a more expensive version of this build uses it.', [DECAY]),
  ] },
  ...['Sceptre', 'Staff', 'Talisman'].map((type) => skip(type, stashFor('Druid'), NO_USE)),
  skip('Crossbow', stashFor('Mercenary'), NO_USE),
  skip('Trap', stashFor('Shadow'), NO_USE),
  { ...skip('Wand', 'Don’t socket for it. Disenchant or sell it.', NO_USE), named: [no('Lifesprig', 'Don’t use it. Stash it for your Druid.', 'It makes spells stronger, and your damage is not spells.')] },
  skip('Spear', 'Don’t socket for it. Disenchant or sell it.', NO_USE),
  ...['Buckler', 'Crest Shield', 'Targe', 'Tower Shield'].map((type) => skip(type, 'Don’t use it. Salvage or sell it.', NO_HAND)),
  skip('Focus', 'Don’t use it. Stash a good one for your Druid.', NO_HAND),
  // Things to wear
  {
    type: 'Evasion + Energy Shield', verdict: 'use', call: 'This is your armour. Wear the piece with more life, energy shield and resistances.', why: 'Your passives raise both, and you have the attributes for it.', sources: [GUIDE, DATA],
    named: [
      wear('Nightwalker', 15, 'Wear it from level 5 to 15, unless you own Seven-League Step.', '10% movement speed.'),
      wear('Ghostmarch', 64, 'Wear it from level 16 to 64, unless you own Seven-League Step.', 'Movement speed and chaos resistance, and your dodge roll passes through enemies.'),
      wear('Vow of Naoma', 53, 'Wear it from level 28 to 53.', 'Much evasion and energy shield, and lightning resistance.'),
      { ...use('Essentia Sanguis', 'Wear it from level 54.', 'Your guide lists it for the endgame. It cost about 150 Exalted Orbs on 15 Dec.', [GUIDE, DECAY]) },
      { ...never('Plaguefinger', 'It stops your freeze, so Winter’s Bite can’t work.'), call: 'Don’t wear it. Stash it for your Poisonburst Monk.' },
      never('The Three Dragons', 'Your cold damage would no longer freeze.'),
    ],
  },
  {
    type: 'Evasion', verdict: 'use', call: 'Wear it when it has more life and resistances.', why: 'You have the Dexterity for it.', sources: [DATA],
    named: [
      wear('Seven-League Step', 64, 'Wear it as soon as you find it, up to level 64.', '40% movement speed, and it needs no attributes.'),
      wear('Foxshade', 15, 'Wear it until level 15.', 'Movement speed at full life, and Dexterity.'),
      wear('Northpaw', 15, 'Wear it until level 15.', 'It adds physical damage to your attacks.'),
      wear('Goldrim', 40, 'Wear it from level 10 to 40.', 'It gives 25 to 35% to all elemental resistances.'),
      wear('The Rat Cage', 59, 'Wear it from level 33 to 59, unless you own Vow of Naoma.', '300 life.'),
    ],
  },
  {
    type: 'Energy Shield', verdict: 'use', call: 'Wear it when it has more life and resistances.', why: 'You have the Intelligence for it.', sources: [DATA],
    named: [
      wear('Wanderlust', 64, 'Wear it from level 11, until you find boots with 25% movement speed.', '20% movement speed, and nothing slows you.'),
      wear('Luminous Pace', 10, 'Wear it in Act 1.', '10% movement speed.'),
    ],
  },
  { ...skip('Armour', 'Don’t wear it. Keep one with life and two resistances in the stash for your Duelist.', NO_STR), named: [
    never('Horns of Brynden', 'Its Rage needs melee hits.'), never('Wings of Caelyn', 'Its Rage needs melee hits.'),
  ] },
  { ...skip('Armour + Evasion', 'Don’t wear it. Sell it.', NO_STR), named: [
    wear('Jarngreipr', 32, 'Wear it from level 6 to 32, unless a rare pair has flat damage and life.', 'It needs only 6 Strength.'),
  ] },
  { ...skip('Armour + Energy Shield', 'Don’t wear it. Keep one with life and two resistances in the stash for your Druid.', NO_STR), named: [
    wear('Enfolding Dawn', 27, 'Wear it from level 1 to 27.', '100 Spirit: Jagged Edge runs as soon as you have the gem. In return your Intelligence gives no mana.'),
    wear('Crown of the Victor', 32, 'Wear it from level 5 to 32.', '+1 to all your skills, and life and mana for each kill.'),
  ] },
  skip('Armour + Evasion + Energy Shield', 'Don’t wear it. Sell it.', NO_STR),
  {
    type: 'Ring', verdict: 'use', call: 'Wear the one with more of the stats below.', why: 'Rings need no attributes.', sources: [GUIDE],
    named: [
      wear('Blackheart', 30, 'Wear it until level 30.', 'It adds damage to your attacks.'),
      use('Death Rush', 'Wear one from level 26.', 'Each kill gives you Onslaught, which makes everything faster.'),
      use('Polcirkeln', 'Wear one from level 65 to 76.', 'It gives the Strength your supports ask for, and cold resistance.'),
    ],
  },
  {
    type: 'Amulet', verdict: 'use', call: 'Wear the one with more of the stats below.', why: 'Amulets need no attributes.', sources: [GUIDE],
    named: [
      wear('Surefooted Sigil', 23, 'Wear it from level 8 to 23.', 'Dexterity, life and a longer dodge roll.'),
      wear('Astramentis', 78, 'Wear it from level 24 to 78. Then you need Spirit on your amulet.', '50 to 100 to all attributes: that covers all your supports.'),
    ],
  },
  {
    type: 'Belt', verdict: 'use', call: 'Wear the one with more life and resistance.', why: 'Belts need no attributes.', sources: [GUIDE],
    named: [
      wear('Birthright Buckle', 40, 'Wear it from level 14 to 40.', 'Your flasks get more charges, and heal at once when you are low.'),
      wear('Meginord\'s Girdle', 76, 'Wear it from level 40 to 76.', 'It gives the Strength your supports ask for, and cold resistance.'),
      no('Coward\'s Legacy', 'Don’t wear it. Sell it: it cost about 30 Exalted Orbs on 15 Dec.', 'Only a more expensive version of this build uses its curse.', [DECAY]),
      use('Headhunter', 'Never sell it. Wear it from level 50.', 'The luxury belt of your build. It costs about 285 Divine Orbs.', [GUIDE]),
      use('Mageblood', 'Never sell it. Wear it.', 'The most expensive belt: about 440 Divine Orbs.', [GUIDE]),
    ],
  },
];
