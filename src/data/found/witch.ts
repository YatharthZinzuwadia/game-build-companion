// Witch: what to do with every kind of weapon, off-hand, armour and jewellery it finds. Minions do the damage, so weapon damage never counts.
import type { ItemPlan, Source } from '../../lib/types.ts';
import { DATA, DUEL_GUIDE, never, skip, wear } from './shared.ts';

const GUIDE: Source = ['https://conquestcapped.com/guides/path-of-exile-2/minion-infernalist-build/', 'Minion Infernalist guide, 16 Dec'];
const LEVELING: Source = ['https://www.poe-vault.com/poe2/witch/infernalist/minion-leveling-build', 'Minion leveling, 11 Dec'];
const NO_USE = 'Your minions fight for you, and your sceptre gives them 100 Spirit.';
const NO_HAND = 'Your off hand holds a focus, which does more for you.';
const NO_DEX = 'You have 7 Dexterity at every level.';
const stashFor = (who: string) => `Don’t socket for it. Stash a good one for your ${who}.`;
/** Something to use from now on. That it is worth it is our own call, from its stats, unless a guide is named. */
const use = (name: string, call: string, why: string, sources = [DATA]) => ({ name, verdict: 'use' as const, call, why, derived: 'using it, from its stats.', sources });
const no = (name: string, call: string, why: string, sources = [DATA]) => ({ name, verdict: 'no' as const, call, why, sources });

export const WITCH: ItemPlan[] = [
  {
    type: 'Sceptre', verdict: 'own', call: 'Hold the one with more + to minion skill levels, then more Spirit. Its damage doesn’t matter.', why: 'It is your main weapon, and gives 100 Spirit.', sources: [LEVELING, GUIDE],
    named: [
      wear('The Dark Defiler', 25, 'Hold it from level 1, until a sceptre has + to minion skill levels.', 'You do more damage for each skeleton.'),
      no('Hand of Weeping Black', 'Never hold it. Disenchant it.', 'It has no Spirit, so your minions vanish.'),
      no('Death\'s Hand', 'Don’t use it. Disenchant it.', 'It lowers your minions’ life.'),
      ...['Guiding Palm', 'Font of Power'].map((name) => no(name, 'Don’t use it. Sell it.', 'It gives no minion levels.')),
      ...['Sacred Flame', 'The Sands of Time'].map((name) => no(name, 'Don’t use it. Sell it.', 'It has far less Spirit, and Spirit is minions.')),
    ],
  },
  {
    type: 'Focus', verdict: 'own', call: 'Hold the one with more minion levels, then energy shield and resistances. Before Act 3 a wand with spell damage is better.', why: 'It is your off hand from Act 3.', sources: [LEVELING, GUIDE],
    named: [
      { ...use('Carrion Call', 'Hold it from level 16, until a focus has + to minion skill levels.', '20 to 30% more minion life and damage.', [GUIDE, LEVELING]) },
      no('Rathpith Globe', 'Don’t use it. Sell it.', 'Your spells would cost you life.'),
    ],
  },
  {
    type: 'Wand', verdict: 'until', level: 41, call: 'Hold it next to your sceptre if it has spell damage or + to spell levels.', why: 'Up to level 41 you cast damage spells yourself.', after: 'Hold a focus instead. Disenchant it.', sources: [LEVELING],
    named: [
      wear('Lifesprig', 41, 'Hold it next to your sceptre up to level 41.', '+1 to 3 levels for all your spells.'),
    ],
  },
  {
    type: 'Crest Shield', verdict: 'no', call: 'Don’t use it. Salvage or sell it. Only a Prism Guardian is worth holding.', why: NO_HAND, sources: [GUIDE],
    named: [{ ...use('Prism Guardian', 'Hold it from level 65, unless your focus has + to minion skill levels.', '50 Spirit. You have the 50 Strength and 50 Intelligence for it.', [GUIDE]) }],
  },
  ...['Buckler', 'Targe', 'Tower Shield'].map((type) => skip(type, 'Don’t use it. Salvage or sell it.', NO_HAND)),
  skip('Staff', stashFor('Druid'), 'It takes both hands, so you lose your sceptre and its Spirit.'),
  { ...skip('One Hand Mace', stashFor('Druid'), NO_USE), named: [no('Trenchtimbre', 'Don’t use it. Sell it.', 'It has minion levels, but takes the place of your focus and its energy shield. You die faster.', [GUIDE])] },
  skip('Two Hand Mace', stashFor('Warrior'), NO_USE),
  skip('Talisman', stashFor('Druid'), NO_USE),
  skip('Two Hand Sword', stashFor('Duelist'), NO_USE),
  { ...skip('One Hand Sword', 'Don’t socket for it. Disenchant or sell it.', NO_USE), named: [no('Greentusk', 'Never sell it. Stash it for your Duelist, who needs two.', 'It is the core item of that build.', [DUEL_GUIDE])] },
  ...['Bow', 'Quiver'].map((type) => skip(type, 'Don’t use it. Stash a good one for your Monk or Ranger.', NO_USE)),
  skip('Crossbow', stashFor('Mercenary'), NO_USE),
  skip('Dagger', stashFor('Monk'), NO_USE),
  skip('Trap', stashFor('Shadow'), NO_USE),
  ...['Spear', 'Quarterstaff'].map((type) => skip(type, 'Don’t socket for it. Disenchant or sell it.', NO_USE)),
  // Things to wear
  {
    type: 'Energy Shield', verdict: 'use', call: 'Wear the piece with more energy shield, life and resistances.', why: 'Your passives raise energy shield, and you have the Intelligence.', sources: [GUIDE, LEVELING],
    named: [
      { ...use('Bones of Ullr', 'Never sell them. Wear them from level 16, also in maps.', 'Undead minions cost less Spirit, so you get more of them.', [GUIDE]), derived: undefined },
      wear('Wanderlust', 40, 'Wear it from level 11, until you own Bones of Ullr.', '20% movement speed, and nothing slows you.'),
      wear('Luminous Pace', 10, 'Wear it until level 10.', '10% movement speed and Intelligence.'),
      wear('Doedre\'s Tenure', 41, 'Wear it from level 16 to 41.', '100% increased spell damage. You cast a little slower.'),
    ],
  },
  {
    type: 'Armour + Energy Shield', verdict: 'use', call: 'Wear it only if you already have the Strength it needs and it has more life and resistances.', why: 'You have 7 Strength up to level 25, and 52 from level 56.', derived: 'the levels, from the attributes in your passive order.', sources: [DATA],
    named: [
      wear('Enfolding Dawn', 32, 'Wear it from level 1, until a body armour with Spirit has life and two resistances.', '100 Spirit: twice the minions. Your Intelligence gives no mana, so drink mana flasks.'),
      wear('Crown of the Victor', 30, 'Wear it from level 5 to 30.', '+1 to all your skills, and life and mana for each kill.'),
      never('Soul Mantle', 'It is made for totems, and it curses you.'),
    ],
  },
  skip('Armour', 'Don’t wear it. Keep one with life and two resistances in the stash for your Duelist.', 'You have too little Strength.'),
  { ...skip('Evasion', 'Don’t wear it. Keep one with life and two resistances in the stash for your Ranger.', NO_DEX), named: [
    wear('Seven-League Step', 40, 'Wear it until you own Bones of Ullr.', '40% movement speed, and it needs no attributes.'),
    no('Goldrim', 'Don’t wear it. Stash it for your Monk.', 'It needs 17 Dexterity, and you have 7.'),
    no('Northpaw', 'Don’t wear it. Disenchant it.', 'It only helps your own attacks, and you cast.'),
  ] },
  skip('Armour + Evasion', 'Don’t wear it. Keep one with life and two resistances in the stash for your Duelist.', NO_DEX),
  skip('Evasion + Energy Shield', 'Don’t wear it. Keep one with life and two resistances in the stash for your Monk.', NO_DEX),
  skip('Armour + Evasion + Energy Shield', 'Don’t wear it. Sell it.', NO_DEX),
  { type: 'Ring', verdict: 'use', call: 'Wear the one with more of the stats below.', why: 'Rings need no attributes.', sources: [GUIDE] },
  {
    type: 'Amulet', verdict: 'use', call: 'Wear the one with + to minion skill levels, then Spirit. A Solar Amulet always gives Spirit.', why: 'Amulets need no attributes.', sources: [GUIDE, LEVELING],
    named: [wear('Astramentis', 41, 'Wear it from level 24 to 41.', '50 to 100 to all attributes: that covers all your supports.')],
  },
  {
    type: 'Belt', verdict: 'use', call: 'Wear the one with more life and resistances.', why: 'Belts need no attributes.', sources: [GUIDE],
    named: [
      wear('Midnight Braid', 40, 'Wear it until level 40.', 'It gives mana and resistances.'),
      no('Headhunter', 'Don’t wear it. Sell it.', 'It rewards your own kills, and your minions do the killing. It costs about 285 Divine Orbs.'),
    ],
  },
];
