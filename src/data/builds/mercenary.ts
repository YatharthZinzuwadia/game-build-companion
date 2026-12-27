import type { Build, Slot } from '../../lib/types.ts';

// Sources: guides for patch 1.0 and 1.0.1 listed at the end, and Path of Building 2 game data.
// Change what this build recommends only when a source for 1.0 or later supports it, and tell the owner.
const RAIDRELAY: [string, string] = ['https://raidrelay.com/poe-2-leveling-builds', 'RaidRelay, 24 Dec'];
const GUIDE = 'https://conquestcapped.com/guides/path-of-exile-2/incendiary-shot-gemling-build/';
const PLANNER = 'https://exilesbase.com/poe2/build/ignite-grenade-gemling-5d-1000-d-CcpAVDwneg';
const NSG = 'https://ninthskygames.com/en/poe2/guides/incendiary-shot-gemling-legionnaire';

// Gems that stay the same over several stages.
const permafrost: Slot = { s: 'Permafrost Bolts', sup: ['Ice Bite I', 'Elemental Armament I'] };
// Concentrated Area would be better here, but two blue supports need 10 Intelligence and this class has 7.
const fragments: Slot = { s: 'Fragmentation Rounds', sup: ['Elemental Armament I', 'Rapid Attacks I'] };
const grenade: Slot = { s: 'Explosive Grenade', sup: ['Fire Attunement'] };
const frostBomb: Slot = { s: 'Frost Bomb', sup: [] };
const herald: Slot = { s: 'Herald of Ash', sup: [] };
const barrier: Slot = { s: 'Virtuous Barrier', sup: [] };
const galvanic: Slot = { s: 'Galvanic Rounds', sup: ['Rapid Attacks I', 'Elemental Armament II', 'Lightning Attunement'] };

export const mercenary: Build = {
  // id is the saved-progress key and the name in src/data/paths. Never change it.
  id: 'mercenary', slug: 'incendiary-shot-gemling', classId: 'mercenary', ascendancyId: 'gemling-legionnaire', color: '#e8b04a',
  cls: 'Mercenary', ascendancy: 'Gemling Legionnaire', name: 'Incendiary Shot', pick: false,
  facts: [['Weapon', 'Crossbow'], ['Damage', 'Freeze and lightning, then fire'], ['Main skill', 'Incendiary Shot from 65'], ['Difficulty', 'Easy'], ['Core unique', 'None']],
  planner: PLANNER,
  guide: GUIDE,
  stages: [
    { id: 'freeze', from: 1, to: 13, name: 'Freeze and shatter' },
    { id: 'galvanic', from: 14, to: 40, name: 'Galvanic Rounds' },
    { id: 'storm', from: 41, to: 64, name: 'Storm bolts' },
    { id: 'maps', from: 65, to: 100, name: 'Incendiary Shot' },
  ],
  skills: {
    'Permafrost Bolts': { t: 1, lv: 1, attr: '', role: 'Freezes, to 64', what: 'Icy bolts that freeze.' },
    'Fragmentation Rounds': { t: 1, lv: 1, attr: '', role: 'Shatters, to 40', what: 'Frozen enemies burst into shrapnel.' },
    'Explosive Grenade': { t: 1, lv: 1, attr: '', role: 'Boss burst, to 64', what: 'A bouncing grenade with a fuse.' },
    'Frost Bomb': { t: 1, lv: 1, attr: '', role: 'Boss opener, to 64', what: 'Pulses that lower cold resistance.' },
    'Herald of Ash': { t: 4, lv: 10, attr: '21 Str', role: 'Spirit buff', what: 'Overkilled enemies explode.' },
    'Galvanic Rounds': { t: 5, lv: 14, attr: '17 Str · 17 Dex', role: 'Main attack, 14 to 64', what: 'Bolts that chain lightning.' },
    'Stormblast Bolts': { t: 11, lv: 41, attr: '41 Str · 41 Dex', role: 'Bosses, 41 to 64', what: 'Bolts that stick. Lightning sets them off.' },
    'Virtuous Barrier': { t: 0, lv: 0, attr: '', role: 'Ascendancy', what: 'A barrier that builds up. It costs no Spirit.' },
    'Eternal Rage': { t: 14, lv: 58, attr: '103 Str', role: 'Spirit buff', what: 'You gain Rage all the time.' },
    'Incendiary Shot': { t: 3, lv: 6, attr: '9 Str · 9 Dex', role: 'Main attack in maps', what: 'Flaming bolts that ignite.' },
    'Oil Grenade': { t: 9, lv: 31, attr: '32 Str · 32 Dex', role: 'Combo in maps', what: 'Oil on the ground that fire sets alight.' },
  },
  loadout: {
    freeze: [permafrost, fragments, grenade, frostBomb, herald],
    galvanic: [{ ...galvanic, isNew: 'New', tip: 'Elemental Armament I until you have the second one, in Act 2.' }, permafrost, fragments, grenade, frostBomb, herald, { ...barrier, isNew: 'After 1st Ascendancy' }],
    storm: [
      galvanic,
      { s: 'Stormblast Bolts', sup: ['Elemental Armament II', 'Concentrated Area'], isNew: 'Replaces Fragmentation Rounds' },
      permafrost, grenade, frostBomb, barrier,
      { ...herald, tip: 'Until level 58. Then its Spirit goes to Eternal Rage.' },
      { s: 'Eternal Rage', sup: [], isNew: 'From level 58' },
    ],
    maps: [
      { s: 'Incendiary Shot', set: 'II', sup: ['Searing Flame III', 'Elemental Armament II', 'Swift Affliction II', 'Ignite III', 'Fire Attunement'], isNew: 'New' },
      { s: 'Oil Grenade', set: 'I', sup: ['Elemental Focus', 'Short Fuse II', 'Nova Projectiles', 'Magnified Area II', 'Encroaching Ground'], isNew: 'New' },
      barrier,
      { s: 'Eternal Rage', sup: [] },
      { ...herald, tip: 'Only once your gear gives 30 Spirit. Alpha’s Howl gives 60.' },
    ],
  },
  spirit: {
    freeze: 'Herald of Ash (30), after the King in the Mists.',
    galvanic: 'Herald of Ash (30).',
    storm: 'Herald of Ash (30). From level 58, Eternal Rage (100) instead. It needs the Gemcrust Skull from Act 5.',
    maps: 'Eternal Rage (100). Herald of Ash comes back with 30 Spirit on your gear.',
  },
  asc: [
    ['1st', 'Trial of the Sekhemas, Act 2', 'Essence of Virtue', 'Grants Virtuous Barrier, which soaks up hits.'],
    ['2nd', 'Trial of Chaos, Act 3', 'Advanced Thaumaturgy', 'Gem quality gives your skills an extra effect.'],
    ['3rd', 'Level 60+ trial', 'Implanted Gems: Motoric Implants', '+2 levels to every skill that needs Dexterity: all your crossbow skills.'],
    ['4th', 'Level 75+ trial', 'Gem Studded', 'Most of your supports are red, so hits on you have no critical damage bonus.'],
  ],
  mastery: 'From level 65 one crossbow serves both weapon sets: right-click the weapon set button on the equipment screen. Put Oil Grenade on set I and Incendiary Shot on set II.',
  anoint: 'Amulet anoint: Flamekeeper, from level 65.',
  rot: {
    freeze: {
      'Packs': [['Permafrost Bolts', 'until frozen'], ['Fragmentation Rounds']],
      'Rares': [['Permafrost Bolts', 'until frozen'], ['Fragmentation Rounds']],
      'Bosses': [['Frost Bomb'], ['Explosive Grenade'], ['Permafrost Bolts', 'until frozen'], ['Fragmentation Rounds']],
      'Danger': [['Dodge roll']],
    },
    galvanic: {
      'Packs': [['Galvanic Rounds', 'spam']],
      'Rares': [['Permafrost Bolts', 'until frozen'], ['Fragmentation Rounds']],
      'Bosses': [['Frost Bomb'], ['Explosive Grenade'], ['Permafrost Bolts', 'until frozen'], ['Fragmentation Rounds']],
      'Danger': [['Dodge roll']],
    },
    storm: {
      'Packs': [['Galvanic Rounds', 'spam']],
      'Rares': [['Stormblast Bolts'], ['Galvanic Rounds', 'sets them off']],
      'Bosses': [['Frost Bomb'], ['Stormblast Bolts'], ['Explosive Grenade'], ['Galvanic Rounds', 'sets them off']],
      'Danger': [['Dodge roll']],
    },
    maps: {
      'Packs': [['Oil Grenade'], ['Incendiary Shot', 'light the oil']],
      'Rares': [['Oil Grenade'], ['Incendiary Shot', 'light the oil']],
      'Bosses': [['Oil Grenade'], ['Incendiary Shot', 'stay on the burning ground'], ['Oil Grenade', 'when the fire fades']],
      'Danger': [['Dodge roll']],
    },
  },
  gear: {
    freeze: { note: 'Flat damage first.', slots: {
      'Weapon (crossbow)': ['Highest damage per second', 'Lesser Glacial Rune'], 'Rings ×2': ['Flat damage', 'Life', 'Resistances'], 'Boots': ['Movement speed'],
      'Helmet, gloves, body': ['Life', 'Resistances'], 'Amulet': ['Life', 'Resistances'], 'Flasks': ['Life', 'Mana'],
    } },
    galvanic: { note: 'Upgrade the crossbow often.', slots: {
      'Weapon (crossbow)': ['High physical and elemental damage', '+ Level of Projectile Skills'], 'Gloves': ['Flat damage', 'Life', 'Resistances'], 'Rings ×2': ['Flat damage', 'Life', 'Resistances'],
      'Boots': ['Movement speed'], 'Helmet, body': ['Life', 'Resistances'], 'Amulet': ['Life', 'Resistances'],
    } },
    storm: { note: 'Look for a crossbow of 300 damage per second before level 65.', slots: {
      'Weapon (crossbow)': ['Highest damage per second', '+ Level of Projectile Skills'], 'Gloves': ['Flat damage', 'Life'], 'Rings ×2': ['Flat damage', 'Resistances', 'Intelligence'],
      'Boots': ['Movement speed', 'Life'], 'Helmet, body': ['Life', 'Resistances'], 'Amulet': ['+ Level of Projectile Skills', 'Life'], 'Belt': ['Life', 'Resistances'],
    } },
    maps: { note: 'Never use a Trarthan Cannon: it fires no bolts.', slots: {
      'Weapon (crossbow)': ['Physical damage', 'Added physical or fire damage', '+ Level of Projectile Skills', 'Attack speed', '2 Greater Desert Runes'],
      'Gloves, rings': ['Added physical or fire damage to attacks', 'Life', 'Resistances', 'Intelligence'], 'Amulet': ['Life', '+ Level of Projectile Skills', 'Spirit', 'Resistances', 'Attributes'],
      'Helmet, body, boots': ['Life', 'Armour', 'Resistances', 'Boots: movement speed', 'Body: 2 Greater Storm Runes'], 'Belt': ['Life', 'Armour', 'Resistances', 'Strength'], 'Jewels': ['Ignite Magnitude', 'Faster Damaging Ailments'],
    } },
  },
  uniques: [
    ['Mist Whisper', 'Makeshift Crossbow', 1, 'Leveling', 'Strong', 'A rare crossbow'],
    ['Surefooted Sigil', 'Jade Amulet', 8, 'Leveling', 'Optional', 'A rare amulet'],
    ['Grip of Winter', 'Firm Bracers', 11, 'Leveling', 'Optional', 'Rare gloves'],
    ['Death Rush', 'Emerald Ring', 26, 'Leveling', 'Optional', 'A rare ring'],
    ['Belly of the Beast', 'Explorer Armour', 33, 'Start of maps', 'Strong', 'A rare body armour with life'],
  ],
  targets: ['Fire, cold, lightning at 75%', 'About 2,000 life', 'Chaos resistance later, when your gear allows', 'Boots with movement speed, always'],
  why: [
    { text: 'Tier S in the averaged launch tier lists, and rated Easy.', source: ['https://www.pacestat.com/poe2', 'PaceStat, 22 Dec'] },
    { text: 'It starts maps on about 10 Exalted of gear, with no unique.', source: [GUIDE, 'Mercenary guide, 16 Dec'] },
    { text: 'Popular: 3,388 Gemlings at level 90 and up play a version of it. That shows how many like it, not how strong it is.', source: RAIDRELAY },
    { text: 'Against it: Incendiary Shot is weak while you level, so you change skills and tree at level 65.', source: [NSG, 'Gemling guide, 22 Dec'] },
  ],
  sources: [
    [GUIDE, 'Incendiary Shot Gemling guide, 16 Dec'],
    ['https://conquestcapped.com/guides/path-of-exile-2/mercenary-leveling/', 'Mercenary leveling, 12 Dec'],
    [NSG, 'Gemling guide with skills per act, 22 Dec'],
    [PLANNER, 'Passive tree for maps by Redviles, 26 Dec'],
    ['https://ninthskygames.com/en/poe2/guides/poe2-weapon-sets-explained', 'Weapon sets, 22 Dec'],
    ['https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/blob/cce19dd/src/Data/Gems.lua', 'Gem data: Path of Building, patch 1.0.1'],
  ],
  milestones: {
    act1: ['Lv 10: Herald of Ash', 'Lv 14: Galvanic Rounds'],
    act2: ['Ascend: Essence of Virtue', 'Lesser Jeweller’s Orb on Galvanic Rounds'],
    act3: ['Ascend: Advanced Thaumaturgy'],
    act4: ['Lv 41: Stormblast Bolts'],
    act5: ['Lv 58: Eternal Rage replaces Herald of Ash', 'Fix resistances before Act 6'],
    act6: ['3rd Ascendancy: Motoric Implants', 'Save 37,000 gold for the tree change'],
    maps: ['Lv 65: Incendiary Shot and Oil Grenade, change the tree', '4th Ascendancy: Gem Studded'],
  },
  respecNote: { level: 65, text: 'Change only with a crossbow of about 300 damage per second. Not there yet? Keep playing the old skills and tree, which work until you are.' },
  stageNotes: { galvanic: { text: 'Of these supports, guides name only Elemental Armament II. The others are our own choice, from what each gem does.', source: [NSG, 'Gemling guide, 22 Dec'] } },
  fightNote: 'Drop the grenade just before a boss appears. In maps, stay on the burning ground and oil again when it fades. Shoot flying enemies with Incendiary Shot.',
  weaponNote: 'Compare crossbows by the damage your main skill shows with each.',
  attributes: {
    title: 'Can I equip this crossbow?', note: 'Crossbows need Strength and Dexterity.',
    multiplier: 1, reductions: [],
    bases: [['Tense Crossbow (5)', 9, 9], ['Sturdy Crossbow (10)', 13, 13], ['Varnished Crossbow (16)', 19, 19], ['Alloy Crossbow (26)', 28, 28], ['Bombard Crossbow (33)', 34, 34], ['Construct Crossbow (38)', 39, 39], ['Blackfire Crossbow (45)', 45, 45], ['Piercing Crossbow (50)', 49, 49], ['Dedalian Crossbow (57)', 56, 56], ['Bleak Crossbow (62)', 60, 60], ['Flexed Crossbow (67)', 74, 74], ['Siege Crossbow (79)', 89, 89]],
  },
};
