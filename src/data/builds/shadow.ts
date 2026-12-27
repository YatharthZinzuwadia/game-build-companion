import type { Build, Slot } from '../../lib/types.ts';

// Sources: guides for patch 1.0 and 1.0.1 listed at the end, and Path of Building 2 game data.
// Change what this build recommends only when a source for 1.0 or later supports it, and tell the owner.
const RAIDRELAY: [string, string] = ['https://raidrelay.com/poe-2-leveling-builds', 'RaidRelay, 24 Dec'];
const GUIDE = 'https://conquestcapped.com/guides/path-of-exile-2/gas-arrow-infiltrator-build/';
const PLANNER = 'https://exilesbase.com/poe2/build/gas-arrow-shadow-fFHAs3PnWT';
const TRAPS: [string, string] = ['https://exilesbase.com/poe2/build/shadow-leveling-qLRmz9bcHS', 'Trap leveling by Fubgun, 23 Dec'];

// Supports need 5 of their colour's attribute each. This class has almost no Strength while it plays traps,
// so red supports are kept to the skills that gain most. See the notes per stage.
const shroud: Slot = { s: 'Shroud', set: 'II', sup: ['Conceal'] };
const freezing: Slot = { s: 'Freezing Trap', sup: ['Ice Bite II', 'Deep Freeze'] };
const concussive: Slot = { s: 'Concussive Trap', sup: ['Concentrated Area', 'Elemental Armament II', 'Elemental Focus'] };
const frostBomb: Slot = { s: 'Frost Bomb', sup: ['Potent Exposure'] };
const mark: Slot = { s: 'Freezing Mark', sup: ['Eternal Mark'] };
const herald: Slot = { s: 'Herald of Ice', sup: ['Magnified Area I'] };
const wind: Slot = { s: 'Wind Dancer', sup: ['Knockback'] };
const vortex: Slot = { s: 'Blazing Vortex', sup: ['Rapid Attacks II', 'Cooldown Recovery II', 'Durability II', 'Concentrated Area'] };
const fire: Slot = { s: 'Flamewalker', sup: ['Magnified Area II'] };
const GAS = ['Fire Attunement', 'Elemental Armament II', 'Heavy Projectiles II', 'Fire Mastery'];
/** The bow setup once gear gives the Intelligence it needs. `remnants` differs between maps and endgame. */
const full = (remnants: string[]): Slot[] => [
  { s: 'Gas Arrow', sup: [...GAS, 'Longshot II'], tip: 'Swap Longshot II for Close Combat II on a hard boss.' },
  vortex,
  { s: 'Frost Bomb', set: 'II', sup: ['Potent Exposure', 'Prolonged Duration II', 'Magnified Area II'] },
  { s: 'Elemental Weakness', set: 'II', sup: ['Efficiency II', 'Prolonged Duration II', 'Heightened Curse', 'Cursed Ground'] },
  { s: 'Projected Mirage', inside: 'Gas Arrow', sup: ['Cooldown Recovery II', 'Elemental Armament II', 'Heavy Projectiles II', 'Concentrated Area'] },
  fire, shroud, wind,
  { s: 'Remnants of Kalguur', sup: remnants },
  { s: 'Ghost Dance', sup: [], tip: 'Only once your amulet gives 30 Spirit.' },
];

const BOW_FIGHT = {
  'Packs': [['Blazing Vortex', 'into them'], ['Gas Arrow', 'at the vortex'], ['Walk through the gas']],
  'Rares': [['Blazing Vortex'], ['Gas Arrow'], ['Walk through the gas']],
  'Bosses': [['Frost Bomb'], ['Elemental Weakness'], ['Blazing Vortex', 'beside it'], ['Gas Arrow'], ['Walk through the gas']],
  'Danger': [['Dodge roll', 'your mirage shoots'], ['Shroud']],
} satisfies Build['rot'][string];
const BOW_GEAR = {
  'Weapon (bow)': ['The Flame of Hope, nothing else'], 'Quiver': ['Added fire or physical damage', 'Attack speed', '+ Level of Projectile Skills'], 'Weapon set II': ['Two daggers', 'Intelligence', 'Attack speed'],
  'Gloves': ['Added fire damage to attacks', 'Attack speed', 'Life', 'Resistances'], 'Rings ×2': ['Added fire or physical damage', 'Intelligence', 'Life', 'Resistances'],
  'Amulet': ['+ Level of Projectile Skills', 'Spirit, 30 or more', 'Intelligence', 'Life'], 'Body': ['Highest evasion you can wear', 'Life', 'Resistances'], 'Helmet': ['Evasion', 'Life', 'Resistances'],
  'Belt': ['Life', 'Strength', 'Resistances'], 'Boots': ['Birth of Fury'],
};
const RED = 'Every red support needs 5 Strength, and your passives give very little. So red ones go only where they do most. Guides also name Elemental Armament and Brutality on the other traps; that needs Strength on your gear.';

export const shadow: Build = {
  // id is the saved-progress key and the name in src/data/paths. Never change it.
  id: 'shadow', slug: 'gas-arrow-infiltrator', classId: 'shadow', ascendancyId: 'infiltrator', color: '#9bd04f',
  cls: 'Shadow', ascendancy: 'Infiltrator', name: 'Gas Arrow', pick: false,
  facts: [['Weapon', 'Traps, then a bow at 65'], ['Damage', 'Cold traps, then fire'], ['Main skill', 'Concussive Trap, then Gas Arrow at 65'], ['Difficulty', 'Medium'], ['Core unique', 'The Flame of Hope']],
  planner: PLANNER,
  guide: GUIDE,
  stages: [
    { id: 'start', from: 1, to: 13, name: 'Two traps' },
    { id: 'mark', from: 14, to: 40, name: 'Freezing Mark' },
    { id: 'null', from: 41, to: 64, name: 'Null Trap' },
    { id: 'gas', from: 65, to: 76, name: 'Gas Arrow' },
    { id: 'maps', from: 77, to: 89, name: 'Blind and burn' },
    { id: 'endgame', from: 90, to: 100, name: 'Endgame' },
  ],
  skills: {
    'Freezing Trap': { t: 1, lv: 1, attr: '', role: 'Freezes, to 64', what: 'Icy burst that freezes.' },
    'Shroud': { t: 1, lv: 1, attr: '', role: 'Escape', what: 'Dash into stealth. Your shade blinds. Needs a dagger.' },
    'Frost Bomb': { t: 1, lv: 1, attr: '', role: 'Boss opener', what: 'Pulses that make enemies take more elemental damage.' },
    'Viper Strike': { t: 1, lv: 1, attr: '', role: 'Filler to level 6', what: 'Poisoning stab. Needs a dagger.' },
    'Shrapnel Trap': { t: 0, lv: 0, attr: '', role: 'Boss setup, to 64', what: 'Comes with your trap weapon. Shards that impale.' },
    'Concussive Trap': { t: 3, lv: 6, attr: '9 Dex · 9 Int', role: 'Main damage to 64', what: 'Shatters frozen enemies.' },
    'Herald of Ice': { t: 4, lv: 10, attr: '13 Dex · 13 Int', role: 'Spirit buff, to 64', what: 'Frozen enemies you shatter explode.' },
    'Scrap Collector': { t: 4, lv: 10, attr: '13 Dex · 13 Int', role: 'Spirit buff, to 64', what: 'Traps leave scraps that power them.' },
    'Wind Dancer': { t: 4, lv: 10, attr: '21 Dex', role: 'Spirit defence', what: 'Evasion that knocks back when hit.' },
    'Ghost Dance': { t: 4, lv: 10, attr: '13 Dex · 13 Int', role: 'Spirit defence', what: 'Gives energy shield back when you are hit.' },
    'Freezing Mark': { t: 7, lv: 22, attr: '24 Dex · 24 Int', role: 'Boss mark, to 64', what: 'The marked enemy freezes more easily.' },
    'Elemental Weakness': { t: 7, lv: 22, attr: '41 Int', role: 'Curse, from 65', what: 'Lowers fire, cold and lightning resistance.' },
    'Dart Traps': { t: 0, lv: 0, attr: '', role: 'Ascendancy', what: 'Darts that fire when your traps go off.' },
    'Null Trap': { t: 11, lv: 41, attr: '41 Dex · 41 Int', role: 'Second trap, 41 to 64', what: 'Rips a hole that grabs enemies.' },
    'Gas Arrow': { t: 7, lv: 22, attr: '41 Dex', role: 'Main attack from 65', what: 'A gas cloud. Fire blows it up.' },
    'Blazing Vortex': { t: 0, lv: 65, attr: '', role: 'Arrow copier', what: 'Comes with The Flame of Hope. A fire vortex that copies your arrows.' },
    'Projected Mirage': { t: 8, lv: 26, attr: '48 Dex', role: 'Spirit buff from 65', what: 'A mirage fires the skill inside it.' },
    'Flamewalker': { t: 0, lv: 65, attr: '', role: 'Lights the gas', what: 'Comes with Birth of Fury. Burning footprints.' },
    'Remnants of Kalguur': { t: 0, lv: 0, attr: '', role: 'Ascendancy', what: 'Kills drop Runic Ward. It costs no Spirit.' },
  },
  loadout: {
    start: [
      { s: 'Freezing Trap', sup: ['Ice Bite I'] },
      { s: 'Concussive Trap', sup: ['Concentrated Area', 'Elemental Armament I'] },
      { s: 'Shrapnel Trap', sup: ['Rearm I'] },
      shroud,
      { s: 'Frost Bomb', sup: [] },
      { s: 'Viper Strike', set: 'II', sup: [], tip: 'Only until you have Concussive Trap.' },
      herald,
    ],
    mark: [
      { ...freezing, tip: 'Ice Bite I until you have the second one, in Act 3.' },
      { ...concussive, tip: 'Elemental Armament I until you have the second one, in Act 2.' },
      { s: 'Shrapnel Trap', sup: ['Rearm I', 'Concentrated Area'] },
      frostBomb,
      { ...mark, isNew: 'New' },
      shroud, herald,
      { s: 'Dart Traps', sup: ['Chain II'], isNew: 'After 2nd Ascendancy' },
      { s: 'Scrap Collector', sup: [], isNew: 'New', tip: 'From Act 3, once you have 60 Spirit.' },
    ],
    null: [
      { ...freezing, sup: [...freezing.sup, 'Elemental Armament II'] },
      concussive,
      { s: 'Shrapnel Trap', sup: ['Rearm I', 'Brutality II'] },
      { s: 'Null Trap', sup: ['Chaos Attunement', 'Magnified Area II', 'Rearm II'], isNew: 'New' },
      frostBomb, mark, shroud,
      { s: 'Dart Traps', sup: ['Chain II', 'Fork'] },
      herald,
      { s: 'Scrap Collector', sup: [] },
      { s: 'Wind Dancer', sup: [], isNew: 'New', tip: 'From Act 5, once you have 90 Spirit.' },
    ],
    gas: [
      { s: 'Gas Arrow', sup: GAS, isNew: 'New' },
      { ...vortex, isNew: 'New' },
      { s: 'Frost Bomb', set: 'II', sup: ['Potent Exposure', 'Prolonged Duration II'] },
      { s: 'Elemental Weakness', set: 'II', sup: ['Efficiency II', 'Prolonged Duration II', 'Heightened Curse'], isNew: 'New', tip: 'Set II needs 41 Intelligence. Your passives give it.' },
      { s: 'Projected Mirage', inside: 'Gas Arrow', sup: ['Cooldown Recovery II', 'Elemental Armament II', 'Heavy Projectiles II'], isNew: 'New' },
      { ...fire, isNew: 'New' },
      shroud, wind,
      { s: 'Remnants of Kalguur', sup: [], isNew: 'After 3rd Ascendancy' },
    ],
    maps: full(['Remnant Potency']),
    endgame: full(['Abundant Remnants II', 'Harmonic Remnants II', 'Remnant Potency']),
  },
  spirit: {
    start: 'Herald of Ice (30), after the King in the Mists.',
    mark: 'Herald of Ice (30). Add Scrap Collector (30) once Ignagduk is dead.',
    null: 'Herald of Ice and Scrap Collector. Act 5: add Wind Dancer (30).',
    gas: 'Projected Mirage (60) and Wind Dancer (30).',
    maps: 'Projected Mirage (60) and Wind Dancer (30). Ghost Dance (30) needs Spirit on your amulet.',
    endgame: 'Projected Mirage (60), Wind Dancer (30) and Ghost Dance (30): 120 together.',
  },
  asc: [
    ['1st', 'Trial of the Sekhemas, Act 2', 'Expert Planning', 'One more use of every skill with a cooldown: all your traps.'],
    ['2nd', 'Trial of Chaos, Act 3', "Target: The Lord's Labyrinth", 'Grants Dart Traps. At level 65 refund it and take Target: Cadigan’s Forge with these 2 points.'],
    ['3rd', 'Level 60+ trial', 'The Grand Heist', 'Keep the 2 points until level 65: it needs Cadigan’s Forge first. Grants Remnants of Kalguur together with the Forge.'],
    ['4th', 'Level 75+ trial', 'Stolen Sight', 'Blinded enemies crit you less. Your blind jewels at 77 blind everything you hit.'],
  ],
  mastery: 'Traps: trap weapon in set I, any dagger in set II for Shroud. From 65: bow and quiver in set I, two daggers with Intelligence in set II for Shroud, Frost Bomb and Elemental Weakness.',
  anoint: 'Amulet anoint: Honed Blade, from level 65.',
  rot: {
    start: {
      'Packs': [['Freezing Trap'], ['Concussive Trap']],
      'Rares': [['Freezing Trap', 'until frozen'], ['Concussive Trap', '3 times']],
      'Bosses': [['Shrapnel Trap', '4 times'], ['Frost Bomb'], ['Freezing Trap', 'until frozen'], ['Concussive Trap', '3 times']],
      'Danger': [['Shroud'], ['Dodge roll']],
    },
    mark: {
      'Packs': [['Freezing Trap'], ['Concussive Trap']],
      'Rares': [['Freezing Mark'], ['Freezing Trap', 'until frozen'], ['Concussive Trap', '3 times']],
      'Bosses': [['Shrapnel Trap', '4 times'], ['Frost Bomb'], ['Freezing Mark'], ['Freezing Trap', 'until frozen'], ['Concussive Trap', '3 times']],
      'Danger': [['Shroud'], ['Dodge roll']],
    },
    null: {
      'Packs': [['Freezing Trap'], ['Concussive Trap']],
      'Rares': [['Freezing Mark'], ['Null Trap'], ['Freezing Trap', 'until frozen'], ['Concussive Trap', '4 times']],
      'Bosses': [['Shrapnel Trap', '4 times'], ['Frost Bomb'], ['Freezing Mark'], ['Null Trap'], ['Freezing Trap', 'until frozen'], ['Concussive Trap', '4 times']],
      'Danger': [['Shroud'], ['Dodge roll']],
    },
    gas: BOW_FIGHT, maps: BOW_FIGHT, endgame: BOW_FIGHT,
  },
  gear: {
    start: { note: 'Your traps hit with your weapon’s damage: a better trap matters most.', slots: {
      'Weapon (trap)': ['Highest physical damage', '+ Level of Trap Skills'], 'Weapon set II': ['Any dagger you can equip'], 'Rings ×2': ['Flat damage to attacks', 'Life', 'Resistances'], 'Boots': ['Movement speed'],
      'Helmet, gloves, body': ['Life', 'Resistances'], 'Amulet': ['Strength', 'Life', 'Resistances'], 'Flasks': ['Life', 'Mana'],
    } },
    mark: { note: 'Buy a better trap at every new base.', slots: {
      'Weapon (trap)': ['Highest physical damage', '+ Level of Trap Skills'], 'Weapon set II': ['Any dagger you can equip'], 'Gloves, rings': ['Flat damage to attacks', 'Life', 'Resistances'], 'Boots': ['Movement speed'],
      'Helmet, body': ['Evasion', 'Life', 'Resistances'], 'Amulet, belt': ['Life', 'Resistances', 'Strength'],
    } },
    null: { note: 'Stop gambling for gear now: the change at level 65 costs about 200,000 gold.', slots: {
      'Weapon (trap)': ['Highest physical damage', '+ Level of Trap Skills'], 'Weapon set II': ['Any dagger you can equip'], 'Gloves, rings': ['Flat damage to attacks', 'Life', 'Resistances'], 'Boots': ['Movement speed'],
      'Helmet, body': ['Evasion', 'Life', 'Resistances'], 'Amulet, belt': ['Life', 'Resistances', 'Intelligence'],
    } },
    gas: { note: 'The Flame of Hope and Birth of Fury carry the build. No trap damage from here on.', slots: BOW_GEAR },
    maps: { note: 'Next buy: a quiver with flat fire damage, then the three blind jewels.', slots: BOW_GEAR },
    endgame: { note: 'Every + Level of Projectile Skills counts. Raise Gas Arrow only as far as your Dexterity allows.', slots: BOW_GEAR },
  },
  uniques: [
    ['The Flame of Hope', 'Tribal Bow', 50, 'Level 65', 'Must', 'None. Keep playing traps'],
    ['Birth of Fury', 'Stone Greaves', 33, 'Level 65', 'Must', 'None. Keep playing traps'],
    ['Sands of Silk', 'Shrouded Vest', 16, 'Leveling', 'Optional', 'Any evasion body armour'],
    ['Heart of the Well', 'Diamond', '—', 'Endgame', 'Optional', 'A rare jewel'],
    ['Headhunter', 'Heavy Belt', 50, 'Far endgame', 'Luxury', 'A rare belt'],
  ],
  targets: ['Fire, cold, lightning at 75%', 'From 65: 89 Dexterity for the bow, 45 Strength for the boots. Your passives give both', 'From 65: Intelligence on rings or amulet, for your supports', 'Boots with movement speed, always'],
  why: [
    { text: 'Its trap leveling is tier S and Easy, and Gas Arrow is tier A, in the averaged launch tier lists.', source: ['https://www.pacestat.com/poe2', 'PaceStat, 22 Dec'] },
    { text: '71% of its level 90 players reached level 95. That shows it survives, not how strong it is.', source: RAIDRELAY },
    { text: 'Popular: 6,653 players at level 90 and up play it. That shows how many like it, not how strong it is.', source: RAIDRELAY },
    { text: 'Against it: from level 65 it needs two uniques and about 200,000 gold for a new tree. Traps work until you have both.', source: [PLANNER, 'Gas Arrow by Fubgun, 25 Dec'] },
  ],
  sources: [
    [PLANNER, 'Gas Arrow by Fubgun, 25 Dec'], TRAPS,
    [GUIDE, 'Gas Arrow Infiltrator guide, 16 Dec'],
    ['https://conquestcapped.com/guides/path-of-exile-2/trap-infiltrator-build/', 'Trap Infiltrator guide, 16 Dec'],
    ['https://conquestcapped.com/guides/path-of-exile-2/shadow-leveling/', 'Shadow leveling, 12 Dec'],
    ['https://mobalytics.gg/poe-2/guides/poison-cloud', 'What sets gas off'],
    ['https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/blob/cce19dd/src/Data/Gems.lua', 'Gem data: Path of Building, patch 1.0.1'],
  ],
  milestones: {
    act1: ['Lv 6: Concussive Trap', 'Lv 10: Herald of Ice'],
    act2: ['Lv 22: Freezing Mark', 'Ascend: Expert Planning'],
    act3: ['Ascend: The Lord’s Labyrinth, for Dart Traps', 'Scrap Collector, once Ignagduk is dead'],
    act4: ['Lv 41: Null Trap', 'Save gold from here'],
    act5: ['Add Wind Dancer', 'Fix resistances before Act 6'],
    act6: ['3rd Ascendancy: keep its 2 points', 'Save 200,000 gold'],
    maps: ['Lv 65: bow, boots, new tree, Gas Arrow', 'Lv 77: three blind jewels', '4th Ascendancy: Stolen Sight'],
  },
  respecNote: { level: 65, text: 'Change only with The Flame of Hope, Birth of Fury and about 200,000 gold. The full list is on the Loot tab. Not there yet? Keep playing traps: open “Null Trap” on the Skills and Fight tabs.' },
  stageNotes: {
    start: { text: RED, source: TRAPS },
    mark: { text: RED, source: TRAPS },
    null: { text: `${RED} The curse Elemental Weakness waits until 65: from level 46 the passive Heavy Frost already ignores the resistances of frozen enemies.`, source: TRAPS },
    gas: { text: 'The planner has a few more blue supports. They come back at level 77, when your gear has the Intelligence.', source: [PLANNER, 'Gas Arrow by Fubgun, 25 Dec'] },
  },
  fightNote: 'Traps: throw Concussive Trap only at frozen enemies. No freeze? Throw 2 Shrapnel Traps, then Freezing Trap again. Bow: gas doesn’t light itself. The burning footprints of your boots do it, so walk through the cloud.',
  weaponNote: 'Traps: compare the damage Concussive Trap shows with each weapon. From 65 your bow is The Flame of Hope.',
  attributes: {
    title: 'Can I equip this trap?', note: 'Trap weapons need Dexterity and Intelligence.',
    multiplier: 1, reductions: [],
    bases: [['Clay Trap (5)', 0, 9, 9], ['Clamping Trap (11)', 0, 14, 14], ['Urn Trap (16)', 0, 19, 19], ['Brazier Trap (21)', 0, 23, 23], ['Bladed Trap (26)', 0, 28, 28], ['Spike Trap (33)', 0, 34, 34], ['Conduit Trap (38)', 0, 39, 39], ['Snare Trap (45)', 0, 45, 45], ['Lead Trap (48)', 0, 48, 48], ['Clockwork Trap (57)', 0, 56, 56]],
  },
};
