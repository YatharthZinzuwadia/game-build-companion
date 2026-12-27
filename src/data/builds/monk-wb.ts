import type { Build, Slot } from '../../lib/types.ts';

// Sources: guides for patch 1.0 and 1.0.1 listed at the end, and Path of Building 2 game data.
// Change what this build recommends only when a source for 1.0 or later supports it, and tell the owner.
const RAIDRELAY: [string, string] = ['https://raidrelay.com/poe-2-leveling-builds', 'RaidRelay, 24 Dec'];
const GUIDE = 'https://rankedboost.com/path-of-exile-2/builds/whirling-blades-acolyte-of-chayula/';
const RANKED: [string, string] = [GUIDE, 'Whirling Blades guide, 21 Dec'];
const DECAY: [string, string] = ['https://conquestcapped.com/guides/path-of-exile-2/acolyte-of-decay-build/', 'Acolyte of Decay guide, 15 Dec'];

// Gems that stay the same over several stages.
const breach: Slot = { s: 'Into the Breach', sup: ['Harmonic Remnants II', 'Abundant Remnants II'] };
const breachFull: Slot = { ...breach, sup: [...breach.sup, 'Remnant Resonance'] };
const shroud: Slot = { s: 'Shroud', sup: ['Conceal', 'Cooldown Recovery II'] };
const vortex: Slot = { s: 'Blade Vortex', sup: ['Rapid Attacks II', 'Living Lightning II', 'Excision', 'Durability II'] };
const aura: Slot = { s: 'Blasphemy', inside: 'Despair', sup: ['Ritualistic Curse', 'Magnified Area II'] };
const heal: Slot = { s: 'Convalescence', sup: ['Cooldown Recovery II'] };
const DAGGERS = ['Highest physical damage', 'Attack speed'];

export const monkBlades: Build = {
  // id is the saved-progress key and the name in src/data/paths. Never change it.
  id: 'monk-wb', slug: 'whirling-blades-acolyte-of-chayula', classId: 'monk', ascendancyId: 'acolyte-of-chayula', color: '#d58ae6',
  cls: 'Monk', ascendancy: 'Acolyte of Chayula', name: 'Whirling Blades', pick: false,
  facts: [['Weapon', 'Two daggers'], ['Damage', 'Chaos: Decay explosions'], ['Main skill', 'Whirling Blades from 41'], ['Difficulty', 'Medium'], ['Core unique', "Winter's Bite"]],
  planner: GUIDE,
  guide: GUIDE,
  stages: [
    { id: 'daggers', from: 1, to: 40, name: 'Daggers' },
    { id: 'blades', from: 41, to: 54, name: 'Whirling Blades' },
    { id: 'aura', from: 55, to: 64, name: 'Curse aura' },
    { id: 'maps', from: 65, to: 100, name: 'Mapping' },
  ],
  skills: {
    'Viper Strike': { t: 1, lv: 1, attr: '', role: 'Tough enemies to 40', what: 'Fast dagger hits with chaos damage.' },
    'Ethereal Knives': { t: 1, lv: 1, attr: '', role: 'Packs to 40', what: 'Throws a spread of knives.' },
    'Shroud': { t: 1, lv: 1, attr: '', role: 'Movement', what: 'Lunge into stealth.' },
    'Jagged Edge': { t: 4, lv: 10, attr: '13 Dex · 13 Int', role: 'Spirit buff to 40', what: 'Impales you pull out add damage.' },
    'Convalescence': { t: 4, lv: 10, attr: '21 Int', role: 'Spirit heal', what: 'Press it: your energy shield recharges now.' },
    'Withering Presence': { t: 4, lv: 10, attr: '21 Int', role: 'Spirit aura from 79', what: 'Nearby enemies take more chaos damage.' },
    'Whirling Blades': { t: 7, lv: 22, attr: '24 Dex · 24 Int', role: 'Main attack from 41', what: 'Spin and throw knives that impale.' },
    'Blasphemy': { t: 8, lv: 26, attr: '48 Int', role: 'Spirit aura from 55', what: 'Keeps Despair on all nearby enemies.' },
    'Despair': { t: 9, lv: 31, attr: '57 Int', role: 'Curse', what: 'Lowers chaos resistance.' },
    'Blade Vortex': { t: 11, lv: 41, attr: '41 Dex · 41 Int', role: 'Bosses from 41', what: 'Hold it: impales become orbiting blades.' },
    'Herald of Chayula': { t: 0, lv: 0, attr: '', role: 'Ascendancy', what: 'Hits leave Decay. Kills make it explode. Comes with a button, Dreamer’s Wrath, that explodes it before the kill.' },
    'Into the Breach': { t: 0, lv: 0, attr: '', role: 'Ascendancy', what: 'Shows flames to run through.' },
  },
  loadout: {
    daggers: [
      { s: 'Ethereal Knives', sup: ['Chain I', 'Rapid Attacks I'] },
      { s: 'Viper Strike', sup: ['Brutality I', 'Swift Affliction I'] },
      { s: 'Shroud', sup: ['Conceal'] },
      { s: 'Jagged Edge', sup: [] },
      { s: 'Herald of Chayula', sup: ['Magnified Area I', 'Deadly Herald'], isNew: 'After 1st Ascendancy' },
      { s: 'Into the Breach', sup: ['Harmonic Remnants II'], isNew: 'After 2nd Ascendancy' },
      { s: 'Despair', sup: [], isNew: 'From level 31' },
    ],
    blades: [
      { s: 'Whirling Blades', sup: ['Chain II', 'Fork', 'Living Lightning II', 'Rapid Attacks II'], isNew: 'Replaces Ethereal Knives' },
      { ...vortex, isNew: 'Replaces Viper Strike' },
      { s: 'Herald of Chayula', sup: ['Deadly Herald', 'Magnified Area II'] },
      breach, shroud,
      { s: 'Despair', sup: [] },
    ],
    aura: [
      { s: 'Whirling Blades', sup: ['Chain III', 'Fork', 'Living Lightning II', 'Rapid Attacks II'] },
      vortex,
      { s: 'Herald of Chayula', sup: ['Deadly Herald', 'Magnified Area II', 'Chaos Mastery'] },
      breachFull, shroud,
      { ...aura, isNew: 'Takes in Despair', tip: 'Put your Despair gem in its first socket.' },
      { ...heal, isNew: 'New' },
    ],
    maps: [
      { s: 'Whirling Blades', sup: ['Ricochet II', 'Chain III', "Dominus' Grasp", 'Living Lightning II', 'Rapid Attacks II'], tip: 'Fork until you own Dominus’ Grasp.' },
      { ...vortex, sup: [...vortex.sup, 'Magnified Area II'] },
      { s: 'Herald of Chayula', sup: ['Deadly Herald', 'Execute III', 'Chaos Mastery', 'Magnified Area II', 'Chaos Attunement'] },
      breachFull,
      { ...shroud, sup: [...shroud.sup, 'Efficiency II'] },
      aura, heal,
      { s: 'Withering Presence', sup: [], isNew: 'From level 79', tip: 'It needs 20 Spirit on your amulet or body armour.' },
    ],
  },
  spirit: {
    daggers: 'Jagged Edge (30), after the King in the Mists. Herald of Chayula costs none.',
    blades: 'Nothing to run: Jagged Edge goes. The next one comes at level 55.',
    aura: 'Blasphemy (60) and Convalescence (30). That needs the Gemcrust Skull from Act 5.',
    maps: 'Blasphemy (60) and Convalescence (30). From level 79 add Withering Presence (30): 120 together.',
  },
  asc: [
    ['1st', 'Trial of the Sekhemas, Act 2', 'Herald of the Dreamer', "Grants Herald of Chayula: hits leave Decay that explodes. Its button is Dreamer’s Wrath."],
    ['2nd', 'Trial of Chaos, Act 3', 'Waking Dream', 'Grants Into the Breach: flames that make you stronger.'],
    ['3rd', 'Level 60+ trial', 'Lucid Dreaming: Choice of Power', 'All flames turn purple and are 50% stronger.'],
    ['4th', 'Level 75+ trial', "Chayula's Gift", 'Chaos resistance counts double.'],
  ],
  mastery: 'A dagger in each hand, both in weapon set I. You don’t need set II.',
  anoint: 'Amulet anoint: Doomsayer, from level 65.',
  rot: {
    daggers: {
      'Packs': [['Shroud'], ['Ethereal Knives']],
      'Rares': [['Viper Strike'], ["Dreamer's Wrath"]],
      'Bosses': [['Despair'], ['Viper Strike'], ["Dreamer's Wrath"]],
      'Danger': [['Dodge roll'], ['Shroud']],
    },
    blades: {
      'Packs': [['Shroud'], ['Whirling Blades']],
      'Rares': [['Whirling Blades'], ["Dreamer's Wrath"]],
      'Bosses': [['Despair'], ['Whirling Blades', '2 or 3 times'], ['Blade Vortex', 'hold'], ["Dreamer's Wrath"]],
      'Danger': [['Dodge roll'], ['Shroud']],
    },
    aura: {
      'Packs': [['Shroud'], ['Whirling Blades']],
      'Rares': [['Whirling Blades'], ["Dreamer's Wrath"]],
      'Bosses': [['Whirling Blades', '2 or 3 times'], ['Blade Vortex', 'hold'], ["Dreamer's Wrath"], ['Convalescence', 'when your shield is low']],
      'Danger': [['Dodge roll'], ['Shroud'], ['Convalescence']],
    },
    maps: {
      'Packs': [['Shroud'], ['Whirling Blades']],
      'Rares': [['Whirling Blades'], ["Dreamer's Wrath"]],
      'Bosses': [['Whirling Blades', '2 or 3 times'], ['Blade Vortex', 'hold'], ["Dreamer's Wrath"], ['Convalescence', 'when your shield is low']],
      'Danger': [['Dodge roll'], ['Shroud'], ['Convalescence']],
    },
  },
  gear: {
    daggers: { note: 'Damage first: change your daggers every 5 to 7 levels.', slots: {
      'Weapons (two daggers)': DAGGERS, 'Helmet, gloves, body': ['Evasion or energy shield', 'Life', 'Resistances'], 'Boots': ['Movement speed'],
      'Rings ×2': ['Flat damage', 'Life', 'Resistances'], 'Amulet, belt': ['Life', 'Resistances', 'Intelligence'], 'Flasks': ['Life', 'Mana'],
    } },
    blades: { note: 'Winter’s Bite goes in your main hand as soon as you can pay for it.', slots: {
      'Main hand': ['Winter’s Bite, or your best dagger until then'], 'Off hand (dagger)': ['+ Level of Attack Skills', ...DAGGERS], 'Helmet, gloves, body': ['Life', 'Energy shield', 'Resistances'],
      'Boots': ['Movement speed', 'Life'], 'Rings ×2': ['Resistances', 'Chaos damage', 'Life'], 'Amulet, belt': ['Life', 'Resistances'],
    } },
    aura: { note: 'Get your resistances ready for maps now.', slots: {
      'Main hand': ['Winter’s Bite, or your best dagger until then'], 'Off hand (dagger)': ['+ Level of Attack Skills', ...DAGGERS], 'Helmet, gloves, body': ['Life', 'Energy shield', 'Resistances'],
      'Boots': ['Movement speed', 'Life'], 'Rings ×2, belt': ['8 Strength together', 'Resistances', 'Life'], 'Amulet': ['Spirit', 'Life', 'Resistances'],
    } },
    maps: { note: 'Spirit first on the amulet, damage first on the off-hand dagger.', slots: {
      'Main hand': ['Winter’s Bite'], 'Off hand (dagger)': ['+ Level of Attack Skills', 'Attack speed', 'Spectral Kris from level 76'],
      'Helmet, gloves, body, boots': ['Life', 'Energy shield', 'Resistances', 'Boots: movement speed', 'Body: Spirit'], 'Rings ×2': ['Resistances', 'Chaos damage', 'Mana leech', '8 Strength, until level 77'],
      'Amulet': ['Spirit, 20 or more', 'Life', 'Energy shield'], 'Belt': ['Life', 'Resistances'], 'Jewels': ['Chaos damage', 'Maximum energy shield'], 'Charms': ['Thawing', 'Stone', 'Staunching'],
    } },
  },
  uniques: [
    ["Winter's Bite", 'Glass Shank', 1, 'Level 41, or as soon as you can pay', 'Core', 'Your best rare dagger'],
    ['Ghostmarch', 'Threaded Shoes', 16, 'Leveling', 'Optional', 'Rare boots with movement speed'],
    ['Nascent Hope', 'Thawing Charm', 12, 'Mapping', 'Optional', 'Any Thawing Charm'],
    ['Essentia Sanguis', 'Furtive Wraps', 54, 'Far endgame', 'Optional', 'Rare gloves'],
  ],
  targets: ['Fire, cold, lightning at 75%', 'At 65: 8 Strength from a ring or belt, until level 77', 'At 79: 20 Spirit from amulet or body armour', 'Boots with movement speed, always'],
  why: [
    { text: 'The most played Monk: 7,565 players at level 90 and up. That shows how many like it, not how strong it is.', source: RAIDRELAY },
    { text: 'Tier A in the averaged launch tier lists.', source: ['https://www.pacestat.com/poe2', 'PaceStat, 22 Dec'] },
    { text: 'One tree from level 1 to 100: you never pay to change it.', source: RANKED },
    { text: 'Against it: you stand next to the boss, and Winter’s Bite cost about 2 Divine on 15 Dec.', source: DECAY },
  ],
  sources: [
    RANKED,
    ['https://raiddex.com/en/path-of-exile-2/builds/whirling-blades-acolyte-of-chayula', 'Whirling Blades page, 24 Dec'],
    DECAY,
    ['https://conquestcapped.com/guides/path-of-exile-2/anoint/', 'Anoint guide, 17 Dec'],
    ['https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/blob/cce19dd/src/Data/Gems.lua', 'Gem data: Path of Building, patch 1.0.1'],
  ],
  // Dreamer's Wrath is a button of the Herald, not a gem of its own.
  shortNames: { 'Herald of Chayula': "Dreamer's Wrath" },
  milestones: {
    act1: ['Two daggers', 'Lv 10: Jagged Edge'],
    act2: ['Ascend: Herald of the Dreamer'],
    act3: ['Ascend: Waking Dream', 'Lv 31: Despair'],
    act4: ['Lv 41: Whirling Blades and Blade Vortex', 'Winter’s Bite, once you can pay'],
    act5: ['Lv 55: Blasphemy and Convalescence', 'Fix resistances before Act 6'],
    act6: ['3rd Ascendancy: Lucid Dreaming'],
    maps: ['Winter’s Bite', '4th Ascendancy: Chayula’s Gift', 'Lv 79: Withering Presence'],
  },
  stageNotes: {
    daggers: { text: 'The guide names these gems, but not when each support comes. That order is our own.', source: RANKED },
    blades: { text: 'The guide names these gems, but not when each support comes. That order is our own.', source: RANKED },
  },
  fightNote: 'Throw Whirling Blades first: Blade Vortex needs its impales. Hold Blade Vortex close to the boss, then press Dreamer’s Wrath. Run through the purple flames.',
  weaponNote: 'Winter’s Bite shows little damage because it has no physical damage. Keep it in your main hand anyway, and compare daggers for the off hand.',
  attributes: {
    title: 'Can I equip this dagger?', note: 'Daggers need Dexterity and Intelligence.',
    multiplier: 1, reductions: [],
    bases: [['Crone Knife (5)', 0, 9, 8], ['Simple Dagger (10)', 0, 15, 11], ['Skinning Knife (16)', 0, 21, 16], ['Moon Dagger (20)', 0, 25, 19], ['Engraved Knife (27)', 0, 33, 24], ['Obsidian Dagger (33)', 0, 39, 29], ['Bloodletting Dagger (39)', 0, 46, 33], ['Mail Breaker (45)', 0, 52, 37], ['Phantom Kris (49)', 0, 57, 40], ['Parrying Dagger (54)', 0, 62, 44], ['Charged Dirk (58)', 0, 66, 47], ['Cinquedea (61)', 0, 69, 49], ['Hexed Blade (67)', 0, 78, 57], ['Spectral Kris (76)', 0, 96, 76]],
  },
};
