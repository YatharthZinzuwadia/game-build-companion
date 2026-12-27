// Warrior: what to do with every kind of weapon, off-hand, armour and jewellery it finds.
import type { ItemPlan, Source } from '../../lib/types.ts';
import { DATA, DUEL_GUIDE, WARRIOR as START, never, skip, wear } from './shared.ts';

const PLANNER: Source = ['https://exilesbase.com/poe2/build/slam-titan-leveling-endgame-IgraqlOgZx', 'Warrior planner, 23 Dec'];
const NO_MACE = 'Your skills need a mace.';
const NO_HAND = 'Your mace takes both hands.';
const TOO_LOW = 'Your Dexterity and Intelligence stay at 7.';
const stashFor = (who: string) => `Don’t socket for it. Stash a good one for your ${who}.`;
/** Something to use from now on. That it is worth it is our own call, from its stats. */
const use = (name: string, call: string, why: string, sources = [DATA]) => ({ name, verdict: 'use' as const, call, why, derived: 'using it, from its stats.', sources });
const compare = (name: string, level: number, why: string) => use(name, `Use it from level ${level}, when Sunder shows more damage with it.`, why);
const no = (name: string, why: string, call = 'Don’t use it. Disenchant it.') => ({ name, verdict: 'no' as const, call, why, sources: [DATA] });

export const WARRIOR: ItemPlan[] = [
  {
    type: 'Two Hand Mace', verdict: 'own', call: 'Equip it when Sunder shows more damage with it than with your mace. Up to level 30, look at Rolling Slam.',
    why: 'Same skills, so nothing to change.', sources: [START, DATA],
    named: [
      wear('Hoghunt', 10, 'Use it until level 10.', 'Far more damage than a normal mace of its level, and many critical hits.'),
      { ...wear('Hrimnor\'s Hymn', 27, 'Use it from level 4 to 27.', 'Your slams cause an extra aftershock.'), sources: [START, DATA] },
      { ...wear('Trephina', 21, 'Use it from level 11 to 21, when Rolling Slam shows more damage with it.', 'It crushes and stuns easily.') },
      { ...wear('Brain Rattler', 27, 'Use it from level 16 to 27, when Rolling Slam shows more damage with it.', 'High lightning damage for its level.') },
      compare('Quecholli', 38, 'High physical damage, and 10 to 15 to all attributes.'),
      use('Tidebreaker', 'Use it from level 45.', '+2 or +3 to all your melee skills, and 20 to 30 Intelligence.'),
      compare('The Hammer of Faith', 61, 'Very high physical damage.'),
      compare('Twisted Empyrean', 70, 'Very high cold damage. You need 163 Strength.'),
      no('The Empty Roar', 'It stops your warcries, and you need them to break your hammer.'),
      no('Shyaba', 'It needs 50 Dexterity.'), no('Chober Chaber', 'It needs 100 Intelligence.'), no('Marohi Erqi', 'It needs 239 Strength.'),
    ],
  },
  { ...skip('One Hand Mace', 'Don’t use it. Stash a good one for your Druid.', 'Your passives are for two-handed maces.'), named: [
    ...['Brynhand\'s Mark', 'Wylund\'s Stake', 'Frostbreath', 'Trenchtimbre', 'Sculpted Suffering', 'Brutus\' Lead Sprinkler', 'Serle\'s Grit', 'Seeing Stars', 'Nebuloch', 'Mjölner', 'Olrovasara', 'Sadist\'s Mercy']
      .map((name) => no(name, 'Your passives are for two-handed maces.')),
  ] },
  skip('Two Hand Sword', stashFor('Duelist'), NO_MACE),
  { ...skip('One Hand Sword', 'Don’t socket for it. Disenchant or sell it.', NO_MACE), named: [
    { name: 'Greentusk', verdict: 'no', call: 'Never sell it. Stash it for your Duelist, who needs two.', why: 'It is the core item of that build.', sources: [DUEL_GUIDE] },
  ] },
  skip('Bow', stashFor('Monk'), NO_MACE),
  skip('Quiver', stashFor('Monk'), NO_MACE),
  skip('Dagger', stashFor('Monk'), NO_MACE),
  ...['Sceptre', 'Staff', 'Talisman'].map((type) => skip(type, stashFor('Druid'), NO_MACE)),
  { ...skip('Wand', 'Don’t socket for it. Disenchant or sell it.', NO_MACE), named: [
    { name: 'Lifesprig', verdict: 'no', call: 'Don’t use it. Stash it for your Druid.', why: 'It makes spells stronger, and you cast none.', sources: [DATA] },
  ] },
  ...['Spear', 'Crossbow', 'Quarterstaff', 'Trap'].map((type) => skip(type, 'Don’t socket for it. Disenchant or sell it.', NO_MACE)),
  ...['Buckler', 'Crest Shield', 'Targe', 'Tower Shield'].map((type) => skip(type, 'Don’t use it. Salvage or sell it.', NO_HAND)),
  skip('Focus', 'Don’t use it. Stash a good one for your Druid.', NO_HAND),
  // Things to wear
  {
    type: 'Armour', verdict: 'use', call: 'This is your armour. Wear the piece with more of the stats below.', why: 'Your passives raise armour, and you have the Strength for it.', sources: [PLANNER, DATA],
    named: [
      wear('Horns of Brynden', 26, 'Wear it until level 26.', '20 to 30 Strength, and Rage when you hit.'),
      { ...use('Thrillsteel', 'Wear it from level 27.', 'Onslaught all the time: you move and attack faster.'), sources: [START, DATA] },
      never('Treefingers', 'It halves the life your Strength gives, and you hold no second weapon.'),
      { ...never('Wings of Caelyn', 'Horns of Brynden does the same job with more Strength.'), call: 'Don’t wear it. Stash it for your Duelist.' },
      never('Kaom\'s Heart', 'It takes all your Spirit, so Herald of Ash and your aura stop.'),
    ],
  },
  { ...skip('Armour + Evasion', 'Don’t wear it. Sell it.', TOO_LOW), named: [
    use('Jarngreipr', 'Wear it from level 6 until rare gloves have more damage and life.', 'Damage, life and attack speed, and it only needs 6 Dexterity.'),
  ] },
  { ...skip('Armour + Energy Shield', 'Don’t wear it. Keep one with life and two resistances in the stash for your Druid.', TOO_LOW), named: [
    wear('Crown of the Victor', 26, 'Wear it from level 5 to 26, unless you have Horns of Brynden.', '+1 to all your skills, and life for each kill.'),
  ] },
  skip('Armour + Evasion + Energy Shield', 'Don’t wear it. Sell it.', TOO_LOW),
  { ...skip('Evasion', 'Don’t wear it. Sell it.', TOO_LOW), named: [
    wear('Seven-League Step', 59, 'Wear it as soon as you find it, up to level 59.', '40% movement speed, and it needs no attributes.'),
    wear('Bristleboar', 30, 'Wear it until level 30.', '40 to 60 life, and Rage when you are hit.'),
  ] },
  skip('Evasion + Energy Shield', 'Don’t wear it. Sell it.', TOO_LOW),
  skip('Energy Shield', 'Don’t wear it. Sell it.', TOO_LOW),
  {
    type: 'Ring', verdict: 'use', call: 'Wear the one with more of the stats below.', why: 'Rings need no attributes.', sources: [PLANNER],
    named: [
      wear('Blackheart', 30, 'Wear it until level 30.', 'It adds damage to your attacks.'),
      wear('Polcirkeln', 45, 'Wear it until level 45 while cold resistance is your lowest.', '20 to 30% cold resistance, and 10 to 15 Strength.'),
      use('Death Rush', 'Wear one from level 26, unless you wear Thrillsteel.', 'It heals you when you hit, and each kill gives Onslaught. It does not stack with Thrillsteel.'),
    ],
  },
  {
    type: 'Amulet', verdict: 'use', call: 'Wear the one with more of the stats below.', why: 'Amulets need no attributes.', sources: [PLANNER, DATA],
    named: [
      wear('Surefooted Sigil', 23, 'Wear it from level 8 to 23.', '40 to 60 life, and a longer dodge roll.'),
      wear('Astramentis', 79, 'Wear it from level 24 until you buy an amulet with melee skill levels.', '50 to 100 to all attributes: that covers every support and mace you need.'),
    ],
  },
  {
    type: 'Belt', verdict: 'use', call: 'Wear the one with more life, Strength and resistance.', why: 'Belts need no attributes.', sources: [PLANNER, DATA],
    named: [
      wear('Birthright Buckle', 30, 'Wear it from level 14 to 30.', 'Your flasks get more charges, and heal at once when you are low.'),
      use('Ryslatha\'s Coil', 'Wear it from level 31.', '80 to 100 life, and a much higher top hit.', [['https://mobalytics.gg/poe-2/builds/titan-sunder-slammer-ulfhednar', 'Sunder build, 21 Dec'], DATA]),
      wear('Meginord\'s Girdle', 69, 'Wear it from level 40 while you are short of Strength.', '40 to 50 Strength and 30 to 45% cold resistance.'),
      { name: 'Headhunter', verdict: 'use', call: 'Wear it from level 50, and never sell it.', why: 'You take the modifiers of the rare enemies you kill. It costs about 285 Divine Orbs.', derived: 'using it, from its stats.', sources: [DATA] },
      { name: 'Mageblood', verdict: 'use', call: 'Wear it, and never sell it.', why: 'It costs about 440 Divine Orbs.', derived: 'using it, from its price and stats.', sources: [DATA] },
    ],
  },
];
