// Huntress: what to do with every kind of weapon, off-hand, armour and jewellery it finds. A crossbow up to level 21, then pets.
import type { ItemPlan, Source } from '../../lib/types.ts';
import { DATA, DUEL_GUIDE, never, skip, wear } from './shared.ts';

const GUIDE: Source = ['https://rankedboost.com/path-of-exile-2/builds/tame-beast-spirit-walker/', 'Tame Beast guide, 21 Dec'];
const BOSS: Source = ['https://poe-vault.com/poe2/huntress/spirit-walker/tamed-boss-beast-build-guide', 'Tamed boss beast, 26 Dec'];
const ZOO: Source = ['https://conquestcapped.com/guides/path-of-exile-2/minion-spirit-walker-build/', 'Minion Spirit Walker guide, 11 Dec'];
const NO_USE = 'You throw grenades with a crossbow, and from level 22 your pets fight.';
const NO_HAND = 'Your off hand holds a buckler, and a sceptre from level 65.';
const NO_STR = 'You have 32 Strength up to level 35, and 52 from level 41.';
const NO_WOLVES = 'It brings no Skeletal Warriors, and Pain Offering needs them.';
const stashFor = (who: string) => `Don’t socket for it. Stash a good one for your ${who}.`;
/** Something to use from now on. That it is worth it is our own call, from its stats, unless a guide is named. */
const use = (name: string, call: string, why: string, sources = [DATA]) => ({ name, verdict: 'use' as const, call, why, derived: 'using it, from its stats.', sources });
const no = (name: string, call: string, why: string, sources = [DATA]) => ({ name, verdict: 'no' as const, call, why, sources });
const several = (names: string[], call: string, why: string) => names.map((name) => no(name, call, why));

export const HUNTRESS: ItemPlan[] = [
  {
    type: 'Crossbow', verdict: 'until', level: 21, call: 'Use the one with the highest damage. Your grenades need a crossbow.', why: 'It is your weapon up to level 21.', after: 'Hold a sceptre and a buckler. Stash the crossbow for your Mercenary.', sources: [ZOO],
    named: [
      wear('Mist Whisper', 4, 'Use it from level 1, until you can hold a Tense Crossbow with more damage.', 'Its bolts chain twice more, and it freezes faster.'),
      wear('Rampart Raptor', 21, 'Use it from level 5 to 21, unless a rare one has more damage.', 'It shoots and reloads fast.'),
      ...several(['Double Vision', 'Ancestral Arbalest', 'Penance', 'Redemption', 'The Last Lament'], 'Don’t use it. Stash it for your Mercenary.', 'You put crossbows away at level 22.'),
    ],
  },
  {
    type: 'Spear', verdict: 'later', level: 65, call: 'Hold the one with the highest damage in your main hand, next to your sceptre. Before that: your starting spear at levels 1 and 2 only.', why: 'After the 3rd Ascendancy your pets gain 60% of its damage.', sources: [GUIDE, BOSS],
    named: [
      { ...use("Tyranny's Grip", 'Never sell it. Buy a runemastered one for level 65 and hold it in your main hand.', 'Very high physical damage, and your pets gain 60% of it.', [GUIDE, BOSS]), derived: undefined },
      ...several(['Splinter of Lorrata', 'Chainsting', 'Skysliver', "Daevata's Wind", 'Tangletongue', "Saitha's Spear", 'Riptide', 'Spire of Ire', "Atziri's Contempt", 'The Ordained'], 'Don’t use it. Sell it.', 'Your build uses Tyranny’s Grip.'),
    ],
  },
  {
    type: 'Sceptre', verdict: 'later', level: 22, call: 'Hold the one with more + to minion skill levels, then more Spirit. Its damage doesn’t matter.', why: 'It brings your Skeletal Warriors and makes every pet stronger.', sources: [GUIDE, BOSS],
    named: [
      no('The Dark Defiler', 'Don’t use it. Stash it for your Witch.', 'Its bonus is for your own hits, and your pets do the hitting.'),
      ...several(['Hand of Weeping Black', 'Palm of the Dreamer'], 'Never hold it. Disenchant it.', 'It has no Spirit for your pets.'),
      ...several(['Sacred Flame', 'The Sands of Time'], 'Don’t use it. Sell it.', 'It has far less Spirit, and Spirit is pets.'),
      no("Death's Hand", 'Don’t use it. Disenchant it.', 'It lowers your minions’ life.'),
      ...several(["Sylvan's Effigy", 'Font of Power', 'Guiding Palm'], 'Don’t use it. Sell it.', NO_WOLVES),
    ],
  },
  {
    type: 'Buckler', verdict: 'until', level: 64, call: 'From level 22 hold the one with more life and resistances. Before that your crossbow takes both hands.', why: 'It fills your off hand next to the sceptre.', after: 'The sceptre moves to your off hand. Sell the buckler.', sources: [GUIDE],
    named: [
      wear('Nocturne', 45, 'Hold it from level 22, until a rare one has life and two resistances.', '10 to 15% to all elemental resistances, and mana.'),
      wear('Silverthorne', 45, 'Hold it from level 26, until a rare one has life and two resistances.', '10 to 15% to all elemental resistances.'),
      wear('Kaltenhalt', 45, 'Hold it from level 22 when cold is your lowest resistance.', '40% cold resistance.'),
      wear('Stalwart Ode', 64, 'Hold it from level 52 to 64.', '10 to 15% to all elemental resistances, and energy shield.'),
      ...several(['Dunkelhalt', 'Rondel de Ezo', 'Bloodbarrier', "Calgyra's Arc", 'Sunsplinter'], 'Don’t use it. Sell it.', 'A rare one with life and resistances is better for you.'),
    ],
  },
  skip('Bow', stashFor('Monk or Ranger'), NO_USE),
  skip('Quiver', 'Don’t use it. Stash a good one for your Monk or Ranger.', 'It only works with a bow.'),
  { ...skip('One Hand Mace', stashFor('Druid'), NO_USE), named: [no('Trenchtimbre', 'Don’t use it. Sell it.', 'Both guides also use it, but only in a runeforged form that needs 72 Strength. You have 52.', [GUIDE, BOSS])] },
  skip('Two Hand Mace', stashFor('Warrior'), NO_USE),
  skip('Talisman', stashFor('Druid'), NO_USE),
  skip('Staff', stashFor('Sorceress'), NO_USE),
  skip('Two Hand Sword', stashFor('Duelist'), NO_USE),
  { ...skip('One Hand Sword', 'Don’t socket for it. Disenchant or sell it.', NO_USE), named: [no('Greentusk', 'Never sell it. Stash it for your Duelist, who needs two.', 'It is the core item of that build.', [DUEL_GUIDE])] },
  skip('Dagger', stashFor('Monk'), NO_USE),
  skip('Trap', stashFor('Shadow'), NO_USE),
  ...['Wand', 'Quarterstaff'].map((type) => skip(type, 'Don’t socket for it. Disenchant or sell it.', NO_USE)),
  ...['Crest Shield', 'Targe', 'Tower Shield'].map((type) => skip(type, 'Don’t use it. Salvage or sell it.', NO_HAND)),
  skip('Focus', 'Don’t use it. Stash a good one for your Witch.', NO_HAND),
  // Things to wear
  {
    type: 'Evasion', verdict: 'use', call: 'Wear the piece with more life and resistances. A helmet with + to minion skill levels wins.', why: 'You have the Dexterity for it.', sources: [GUIDE, DATA],
    named: [
      wear('Foxshade', 21, 'Wear it until level 21.', '20 to 30 Dexterity, and much more evasion while your life is full.'),
      wear('Goldrim', 40, 'Wear it from level 10 to 40, unless you find a helmet with + to minion skill levels.', 'It gives 25 to 35% to all elemental resistances.'),
      wear('Seven-League Step', 64, 'Wear it as soon as you find it, up to level 64.', '40% movement speed, and it needs no attributes.'),
    ],
  },
  { type: 'Evasion + Energy Shield', verdict: 'use', call: 'Wear the piece with more life and resistances. A helmet with + to minion skill levels wins.', why: 'You have the Dexterity and Intelligence for it.', sources: [GUIDE, DATA] },
  {
    type: 'Energy Shield', verdict: 'no', call: 'Don’t wear it. Keep one with life and two resistances in the stash for your Sorceress or Witch.', why: 'It asks for more Intelligence than you have.', sources: [DATA],
    named: [wear('Wanderlust', 64, 'Wear it from level 22 to 64, unless you have Seven-League Step.', '20% movement speed, and nothing slows you.')],
  },
  {
    type: 'Armour + Energy Shield', verdict: 'no', call: 'Don’t wear it, except for the uniques below. Sell it.', why: NO_STR, sources: [DATA],
    named: [
      wear('Enfolding Dawn', 35, 'Wear it from level 22 to 35.', '100 Spirit: that runs more pets. Your Intelligence gives no mana, and you hardly need any.'),
      { ...use('Soul Mantle', 'Never sell it. Wear it from level 36, also in maps.', '75 Spirit, 10 Strength and 15 Intelligence. Its totem lines do nothing for you.', [GUIDE, BOSS]), derived: undefined },
      wear('Crown of the Victor', 40, 'Wear it from level 5 to 40, unless you find a helmet with + to minion skill levels.', '+1 to all your skills, pets too.'),
    ],
  },
  skip('Armour', 'Don’t wear it. Keep one with life and two resistances in the stash for your Duelist.', NO_STR),
  skip('Armour + Evasion', 'Don’t wear it. Keep one with life and two resistances in the stash for your Duelist.', NO_STR),
  skip('Armour + Evasion + Energy Shield', 'Don’t wear it. Sell it.', NO_STR),
  { type: 'Ring', verdict: 'use', call: 'Wear the one with more life, resistances and Dexterity.', why: 'Rings need no attributes.', sources: [GUIDE], named: [
    never('Original Sin', 'It only changes your own damage, and your pets do the damage.'),
    never('Evergrasping Ring', 'Your pets hit harder, but so do the enemies near you.'),
  ] },
  {
    type: 'Amulet', verdict: 'use', call: 'Wear the one with + to minion skill levels, then Spirit, life and resistances.', why: 'Amulets need no attributes.', sources: [GUIDE, ZOO],
    named: [
      wear('Surefooted Sigil', 21, 'Wear it from level 8 to 21.', '40 to 60 life and 20 to 30 Dexterity.'),
      wear('Astramentis', 64, 'Wear it from level 24 to 64.', '50 to 100 to all attributes: that allows higher gems for all your pets.'),
    ],
  },
  { type: 'Belt', verdict: 'use', call: 'Wear the one with more life and resistances.', why: 'Belts need no attributes.', sources: [GUIDE], named: [
    no('Headhunter', 'Don’t wear it. Sell it.', 'It costs about 285 Divine Orbs. That pays for all your other gear.'),
  ] },
];
