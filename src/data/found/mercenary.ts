// Mercenary: what to do with every kind of weapon, off-hand, armour and jewellery it finds.
import type { ItemPlan, Source } from '../../lib/types.ts';
import { DATA, DUEL_GUIDE, never, skip, wear } from './shared.ts';

const GUIDE: Source = ['https://conquestcapped.com/guides/path-of-exile-2/incendiary-shot-gemling-build/', 'Mercenary guide, 16 Dec'];
const START: Source = ['https://conquestcapped.com/guides/path-of-exile-2/mercenary-leveling/', 'Mercenary leveling, 12 Dec'];
const NO_BOLT = 'Your skills need a crossbow.';
const NO_HAND = 'A crossbow takes both hands.';
const NO_INT = 'You have almost no Intelligence.';
const stashFor = (who: string) => `Don’t socket for it. Stash a good one for your ${who}.`;
/** Something to use from now on. That it is worth it is our own call, from its stats. */
const use = (name: string, call: string, why: string, sources = [DATA]) => ({ name, verdict: 'use' as const, call, why, derived: 'using it, from its stats.', sources });
const compare = (name: string, level: number, why: string) => use(name, `Use it from level ${level}, when your main skill shows more damage with it.`, why);
const no = (name: string, call: string, why: string, sources = [DATA]) => ({ name, verdict: 'no' as const, call, why, sources });

export const MERCENARY: ItemPlan[] = [
  {
    type: 'Crossbow', verdict: 'own', call: 'Equip it when your main skill shows more damage with it than with your crossbow.', why: 'Same skills, so nothing to change.', sources: [GUIDE, DATA],
    named: [
      { ...wear('Mist Whisper', 31, 'Use it from level 1 to 31, unless a rare one shows more damage.', 'Its bolts chain twice more, and it freezes faster.'), sources: [START, DATA] },
      compare('Rampart Raptor', 5, 'It shoots and reloads fast.'), compare('Double Vision', 20, 'High physical damage and an extra bolt.'), compare('The Last Lament', 75, 'Very high physical damage. You need 89 Strength and 89 Dexterity.'),
      no('Redemption', 'Don’t use it. Sell it.', 'It fires no bolts, only grenades.', [GUIDE, DATA]),
      no('Ancestral Arbalest', 'Don’t use it. Disenchant it.', 'It is built for totems.'),
    ],
  },
  { ...skip('Bow', stashFor('Monk or Ranger'), NO_BOLT) },
  skip('Quiver', 'Don’t use it. Stash a good one for your Monk or Ranger.', 'It only works with a bow.'),
  skip('One Hand Mace', stashFor('Druid'), NO_BOLT),
  skip('Two Hand Mace', stashFor('Warrior'), NO_BOLT),
  skip('Two Hand Sword', stashFor('Duelist'), NO_BOLT),
  { ...skip('One Hand Sword', 'Don’t socket for it. Disenchant or sell it.', NO_BOLT), named: [no('Greentusk', 'Never sell it. Stash it for your Duelist, who needs two.', 'It is the core item of that build.', [DUEL_GUIDE])] },
  skip('Dagger', stashFor('Monk'), NO_BOLT),
  ...['Sceptre', 'Staff', 'Talisman'].map((type) => skip(type, stashFor('Druid'), NO_BOLT)),
  { ...skip('Wand', 'Don’t socket for it. Disenchant or sell it.', NO_BOLT), named: [no('Lifesprig', 'Don’t use it. Stash it for your Druid.', 'It makes spells stronger, and Frost Bomb is your only one.')] },
  ...['Spear', 'Quarterstaff', 'Trap'].map((type) => skip(type, 'Don’t socket for it. Disenchant or sell it.', NO_BOLT)),
  ...['Buckler', 'Crest Shield', 'Targe', 'Tower Shield'].map((type) => skip(type, 'Don’t use it. Salvage or sell it.', NO_HAND)),
  skip('Focus', 'Don’t use it. Stash a good one for your Druid.', NO_HAND),
  // Things to wear
  { type: 'Armour', verdict: 'use', call: 'Wear the piece with more life and resistances.', why: 'Your passives raise armour, and you have the Strength for it.', sources: [GUIDE, DATA], named: [
    wear('Horns of Brynden', 26, 'Wear it until level 26.', '20 to 30 Strength.'),
  ] },
  {
    type: 'Armour + Evasion', verdict: 'use', call: 'Wear the piece with more life and resistances.', why: 'You have the Strength and Dexterity for it.', sources: [GUIDE, DATA],
    named: [
      { ...use('Belly of the Beast', 'Wear it from level 33, and keep it for maps.', '100 to 150 life, and your life flasks heal at once.'), sources: [GUIDE, DATA] },
      wear('Greymake', 19, 'Wear it from level 5 to 19.', '30 to 50 of every attribute, minus your level.'),
      wear('The Knight-errant', 14, 'Wear it from level 6 to 14.', '10% movement speed.'),
    ],
  },
  {
    type: 'Evasion', verdict: 'use', call: 'Wear it when it has more life and resistances.', why: 'From level 45 the passive Iron Reflexes turns evasion into armour.', sources: [GUIDE, DATA],
    named: [
      wear('Goldrim', 32, 'Wear it from level 10 to 32.', 'It gives 25 to 35% to all elemental resistances.'),
      wear('Northpaw', 10, 'Wear it until level 10.', 'It adds physical damage to your attacks.'),
      { ...wear('Grip of Winter', 44, 'Wear it from level 11 to 44.', 'Cold damage, cold resistance and faster freezing.'), sources: [START, DATA] },
      wear('Seven-League Step', 64, 'Wear it as soon as you find it, up to level 64.', '40% movement speed, and it needs no attributes.'),
      wear('The Rat Cage', 64, 'Wear it from level 33 to 64, unless you have Belly of the Beast.', '300 life.'),
      use('Alpha\'s Howl', 'Wear it from level 61.', '60 Spirit: Herald of Ash runs together with Eternal Rage.'),
      use('Atziri\'s Step', 'Wear it from level 65.', '30% movement speed and 70 to 100 life.'),
    ],
  },
  { ...skip('Armour + Energy Shield', 'Don’t wear it. Sell it.', NO_INT), named: [
    wear('Crown of the Victor', 31, 'Wear it from level 5 to 31.', '+1 to all your skills, and life and mana for each kill.'),
  ] },
  ...['Energy Shield', 'Evasion + Energy Shield', 'Armour + Evasion + Energy Shield'].map((type) => skip(type, 'Don’t wear it. Sell it.', NO_INT)),
  {
    type: 'Ring', verdict: 'use', call: 'Wear the one with more of the stats below.', why: 'Rings need no attributes.', sources: [GUIDE],
    named: [
      wear('Blackheart', 19, 'Wear it until level 19.', 'It adds damage to your attacks.'),
      wear('Polcirkeln', 44, 'Wear one from level 12 to 44.', 'Cold damage, cold resistance, and chilled enemies shatter as if frozen.'),
      { ...use('Death Rush', 'Wear one from level 26.', 'Each kill gives you Onslaught, which makes everything faster.'), sources: [START, DATA] },
      no('Blackflame', 'Don’t wear it. Sell it.', 'It turns your ignite into chaos damage. Only expensive versions of this build use that.', [GUIDE, DATA]),
      never('Original Sin', 'It turns your damage into chaos, so nothing freezes or ignites.'),
    ],
  },
  {
    type: 'Amulet', verdict: 'use', call: 'Wear the one with more of the stats below.', why: 'Amulets need no attributes.', sources: [GUIDE, DATA],
    named: [
      { ...wear('Surefooted Sigil', 23, 'Wear it from level 8 to 23.', 'Dexterity, life and a longer dodge roll.'), sources: [START, DATA] },
      wear('Astramentis', 79, 'Wear it from level 24 until you buy an amulet with projectile skill levels.', '50 to 100 to all attributes: that covers every support and crossbow.'),
      no('Defiance of Destiny', 'Don’t wear it. Sell it: it cost about 6 Divine Orbs on 16 Dec.', 'An amulet with projectile skill levels does more damage.', [GUIDE]),
    ],
  },
  {
    type: 'Belt', verdict: 'use', call: 'Wear the one with more life and resistance.', why: 'Belts need no attributes.', sources: [GUIDE],
    named: [
      wear('Birthright Buckle', 40, 'Wear it from level 14 to 40.', 'Your flasks get more charges, and heal at once when you are low.'),
      { ...no('Headhunter', 'Don’t wear it. Sell it: it costs about 285 Divine Orbs.', 'That pays for every upgrade this build has, many times over.'), derived: 'selling it, from its price.' },
    ],
  },
];
