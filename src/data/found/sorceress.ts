// Sorceress: what to do with every kind of weapon, off-hand, armour and jewellery it finds. Spells do the damage, so weapon damage never counts.
import type { ItemPlan, Source } from '../../lib/types.ts';
import { DATA, DUEL_GUIDE, never, skip, wear } from './shared.ts';

const GUIDE: Source = ['https://conquestcapped.com/guides/path-of-exile-2/spark-comet-stormweaver-build/', 'Spark Comet guide, 13 Dec'];
const CREATOR: Source = ['https://mobalytics.gg/poe-2/profile/animeprincess/builds/1-0-spark-comet-stormweaver-ultimate-endgame-guide', 'Endgame guide, 24 Dec'];
const STEPS: Source = ['https://ninthskygames.com/en/poe2/guides/spark-comet-stormweaver', 'Spark Comet, 22 Dec'];
const SPELLS = 'You cast spells, and this only helps attacks.';
const HANDS = 'Your staff takes both hands.';
const NO_DEX = 'You have only 12 Dexterity up to level 40, and 22 after it.';
const stashFor = (who: string) => `Don’t socket for it. Stash a good one for your ${who}.`;
/** Something to use from now on. That it is worth it is our own call, from its stats, unless a guide is named. */
const use = (name: string, call: string, why: string, sources = [DATA]) => ({ name, verdict: 'use' as const, call, why, derived: 'using it, from its stats.', sources });
const no = (name: string, call: string, why: string, sources = [DATA]) => ({ name, verdict: 'no' as const, call, why, sources });
const UNTIL_STAFF = 'Hold it from level 1, until a staff has + to spell skill levels.';

export const SORCERESS: ItemPlan[] = [
  {
    type: 'Staff', verdict: 'own', call: 'Hold the one with more + to spell skill levels, then more spell damage. Its own damage doesn’t matter.', why: 'It is your main weapon.', sources: [GUIDE, STEPS],
    named: [
      wear('Dusk Vigil', 25, UNTIL_STAFF, 'More than 50% more spell damage, and it brings Ember Fusillade from the start.'),
      wear('Earthbound', 25, UNTIL_STAFF, 'More than 50% more spell damage, and it brings Spark.'),
      wear("Taryn's Shiver", 25, UNTIL_STAFF, 'More than 50% more spell damage.'),
      wear('The Searing Touch', 40, 'Hold it from level 16, until a staff has + to spell skill levels and spell damage.', 'More than 50% more fire spell damage, and your Embers are fire.'),
      use('Sire of Shards', 'Hold it in weapon set II only.', 'It is a Chiming Staff, so it brings Sigil of Power. In set I it would scatter your shots.'),
      no('The Burden of Shadows', 'Don’t use it. Sell it.', 'Your spells would cost life instead of mana.'),
    ],
  },
  {
    type: 'Wand', verdict: 'no', call: 'Don’t use it. Disenchant or sell it. Only a Lifesprig is worth holding.', why: HANDS, sources: [DATA],
    named: [
      wear('Lifesprig', 10, 'Hold it until your first staff with + to spell skill levels.', '+1 to 3 levels for all your spells.'),
      no("Adonia's Ego", 'Don’t use it. Sell it.', 'It lowers your resistances for each Power Charge.'),
    ],
  },
  skip('Focus', 'Don’t use it. Stash a good one for your Witch.', HANDS),
  skip('Sceptre', 'Don’t use it. Stash a good one for your Witch or Druid.', HANDS),
  ...['Crest Shield', 'Buckler', 'Targe', 'Tower Shield'].map((type) => skip(type, 'Don’t use it. Salvage or sell it.', HANDS)),
  skip('One Hand Mace', stashFor('Druid'), SPELLS),
  skip('Two Hand Mace', stashFor('Warrior'), SPELLS),
  skip('Talisman', stashFor('Druid'), SPELLS),
  skip('Two Hand Sword', stashFor('Duelist'), SPELLS),
  { ...skip('One Hand Sword', 'Don’t socket for it. Disenchant or sell it.', SPELLS), named: [no('Greentusk', 'Never sell it. Stash it for your Duelist, who needs two.', 'It is the core item of that build.', [DUEL_GUIDE])] },
  ...['Bow', 'Quiver'].map((type) => skip(type, 'Don’t use it. Stash a good one for your Monk or Ranger.', SPELLS)),
  skip('Crossbow', stashFor('Mercenary'), SPELLS),
  skip('Dagger', stashFor('Monk'), SPELLS),
  skip('Trap', stashFor('Shadow'), SPELLS),
  ...['Spear', 'Quarterstaff'].map((type) => skip(type, 'Don’t socket for it. Disenchant or sell it.', SPELLS)),
  // Things to wear
  {
    type: 'Energy Shield', verdict: 'use', call: 'Wear the piece with more energy shield, life and resistances.', why: 'Your passives raise energy shield, and you have the Intelligence.', sources: [GUIDE, STEPS],
    named: [
      wear('Wanderlust', 45, 'Wear it from level 11 to 45.', '20% movement speed, and nothing slows you.'),
      wear('Luminous Pace', 10, 'Wear it until level 10.', '10% movement speed and Intelligence.'),
      wear("Doedre's Tenure", 41, 'Wear it from level 16 to 41.', '100% increased spell damage. You cast a little slower.'),
      wear('Ghostwrithe', 21, 'Wear it from level 1 to 21.', '100 energy shield, far more than other early robes.'),
      wear('Cloak of Flame', 40, 'Wear it from level 22 to 40.', 'Half of the physical damage you take becomes fire, and it gives fire resistance.'),
      never("Kitoko's Current", 'It makes you cast 10 to 15% slower.'),
    ],
  },
  {
    type: 'Armour + Energy Shield', verdict: 'use', call: 'Wear it only if you already have the Strength it needs and it has more life and resistances.', why: 'You have 12 Strength from level 13, and 27 from level 41.', derived: 'the levels, from the attributes in your passive order.', sources: [DATA],
    named: [
      wear('Crown of the Victor', 30, 'Wear it from level 5 to 30.', '+1 to all your skills, and life and mana for each kill.'),
      no('Enfolding Dawn', 'Don’t wear it. Stash it for your Witch.', 'Your Intelligence would give no mana, and you cast all the time.'),
      no('Blueflame Bracers', 'Don’t wear them. Sell them.', 'They turn your fire into cold, and you need fire to ignite.'),
    ],
  },
  skip('Armour', 'Don’t wear it. Keep one with life and two resistances in the stash for your Duelist.', 'You have too little Strength.'),
  { ...skip('Evasion', 'Don’t wear it. Keep one with life and two resistances in the stash for your Ranger.', NO_DEX), named: [
    wear('Goldrim', 60, 'Wear it from level 40 to 60.', '25 to 35% to all three elemental resistances. You have the 17 Dexterity from level 40.'),
    wear('Seven-League Step', 45, 'Wear it from level 1 to 45.', '40% movement speed, and it needs no attributes.'),
  ] },
  skip('Armour + Evasion', 'Don’t wear it. Keep one with life and two resistances in the stash for your Duelist.', NO_DEX),
  skip('Evasion + Energy Shield', 'Don’t wear it. Keep one with life and two resistances in the stash for your Monk.', NO_DEX),
  skip('Armour + Evasion + Energy Shield', 'Don’t wear it. Sell it.', NO_DEX),
  {
    type: 'Ring', verdict: 'use', call: 'Wear the one with more resistances and life.', why: 'Rings need no attributes.', sources: [GUIDE],
    named: [
      { ...use('Call of the Brotherhood', 'Never sell it. Wear it from level 75.', 'It turns all your lightning damage into cold, so Spark freezes.', [CREATOR]), derived: undefined },
      wear('Glowswarm', 40, 'Wear it from level 1 to 40.', '60 to 90 mana, and your mana flask refills itself.'),
      use("Ventor's Gamble", 'Wear it from level 64 only if it has Spirit and no negative resistance.', 'Spirit brings Comet closer.'),
      never('Original Sin', 'It turns your damage into chaos, so nothing freezes.'),
    ],
  },
  {
    type: 'Amulet', verdict: 'use', call: 'Wear the one with + to spell skill levels, then Spirit. A Solar Amulet always gives Spirit.', why: 'Amulets need no attributes.', sources: [GUIDE, STEPS],
    named: [
      wear('Astramentis', 64, 'Wear it from level 24 to 64.', '50 to 100 to all attributes: that covers every gem and support.'),
      { ...use('Yoke of Suffering', 'Wear it in maps, until you need Spirit for Comet.', 'Enemies take more damage for each ailment you put on them.', [STEPS]), derived: undefined },
    ],
  },
  {
    type: 'Belt', verdict: 'use', call: 'Wear the one with more life and resistances.', why: 'Belts need no attributes.', sources: [GUIDE],
    named: [
      wear('Midnight Braid', 40, 'Wear it until level 40.', 'It gives mana and resistances.'),
      wear('Birthright Buckle', 40, 'Wear it from level 14 to 40.', 'Your flasks work at once when you are almost empty.'),
      never('Soul Tether', 'It drains your energy shield all the time.'),
      no('Headhunter', 'Don’t wear it. Sell it.', 'It costs about 285 Divine Orbs. That pays for all your other gear.'),
    ],
  },
];
