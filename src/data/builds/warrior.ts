import type { Build, Slot } from '../../lib/types.ts';

// Sources: guides for patch 1.0 and 1.0.1 listed at the end, and Path of Building 2 game data.
// Change what this build recommends only when a source for 1.0 or later supports it, and tell the owner.
const RAIDRELAY: [string, string] = ['https://raidrelay.com/poe-2-leveling-builds', 'RaidRelay, 24 Dec'];
const GUIDE = 'https://conquestcapped.com/guides/path-of-exile-2/sunder-titan-build/';
const PLANNER = 'https://exilesbase.com/poe2/build/slam-titan-leveling-endgame-IgraqlOgZx';

// Gems that stay the same over several stages.
const rolling: Slot = { s: 'Rolling Slam', sup: ['Fist of War I', 'Rage I'] };
const boneshatter: Slot = { s: 'Boneshatter', sup: [] };
const perfect: Slot = { s: 'Perfect Strike', sup: ['Window of Opportunity I'] };
const cry: Slot = { s: 'Infernal Cry', sup: ['Tireless', 'Raging Cry'] };
const earthshatter: Slot = { s: 'Earthshatter', sup: ['Fire Attunement', 'Concentrated Area'] };
const leap: Slot = { s: 'Leap Slam', sup: [] };
const herald: Slot = { s: 'Herald of Ash', sup: ['Magnified Area I'] };
// Two blue supports need 10 Intelligence and this class has 7, so Concentrated Area takes the only place.
const heraldRed: Slot = { s: 'Herald of Ash', sup: ['Fire Attunement'] };
const ARMOUR = ['Life', 'Resistances', 'Armour'];
const early = { 'Helmet, body, gloves': ARMOUR, 'Rings ×2': ['Flat damage', 'Life', 'Resistances'], 'Boots': ['Movement speed'], 'Belt': ['Life'], 'Flasks': ['Life', 'Mana'] };

export const warrior: Build = {
  // id is the saved-progress key and the name in src/data/paths. Never change it.
  id: 'warrior', slug: 'sunder-titan', classId: 'warrior', ascendancyId: 'titan', color: '#e08a5a',
  cls: 'Warrior', ascendancy: 'Titan', name: 'Sunder', pick: false,
  facts: [['Weapon', 'Two-handed mace'], ['Damage', 'Slams: physical and fire'], ['Main skill', 'Sunder from 31'], ['Difficulty', 'Medium'], ['Core unique', 'None']],
  planner: PLANNER,
  guide: GUIDE,
  stages: [
    { id: 'slam', from: 1, to: 13, name: 'Rolling Slam' },
    { id: 'strike', from: 14, to: 21, name: 'Perfect Strike' },
    { id: 'shatter', from: 22, to: 30, name: 'Earthshatter' },
    { id: 'sunder', from: 31, to: 64, name: 'Sunder' },
    { id: 'maps', from: 65, to: 100, name: 'Mapping' },
  ],
  skills: {
    'Rolling Slam': { t: 1, lv: 1, attr: '', role: 'Main attack to 30', what: 'Two slams with one button.' },
    'Boneshatter': { t: 1, lv: 1, attr: '', role: 'Finisher', what: 'Blows up an enemy that is primed for stun.' },
    'Infernal Cry': { t: 3, lv: 6, attr: '14 Str', role: 'Warcry', what: 'Stronger hits. Later it also shatters your hammer.' },
    'Herald of Ash': { t: 4, lv: 10, attr: '21 Str', role: 'Spirit buff', what: 'Overkilled enemies explode.' },
    'Perfect Strike': { t: 5, lv: 14, attr: '28 Str', role: 'Bosses, 14 to 30', what: 'Charge it, release on the flash.' },
    'Earthshatter': { t: 7, lv: 22, attr: '41 Str', role: 'Bosses', what: 'A fissure with a stone pillar. A warcry bursts it.' },
    'Leap Slam': { t: 7, lv: 22, attr: '41 Str', role: 'Movement', what: 'Jump over gaps and out of danger.' },
    'Overwhelming Presence': { t: 8, lv: 26, attr: '48 Str', role: 'Spirit aura', what: 'Nearby enemies are easier to stun and ignite.' },
    'Sunder': { t: 9, lv: 31, attr: '57 Str', role: 'Main attack', what: 'A long fissure that clears packs.' },
    'Forge Hammer': { t: 9, lv: 31, attr: '57 Str', role: 'Bosses', what: 'A thrown hammer. A warcry shatters it into fire cracks.' },
    'Ancestral Cry': { t: 13, lv: 52, attr: '92 Str', role: 'Big buff in maps', what: 'You fight as Kaom for a while.' },
    'Berserk': { t: 14, lv: 58, attr: '103 Str', role: 'Spirit buff', what: 'Stronger Rage. It costs Life while you keep your Rage.' },
  },
  loadout: {
    slam: [rolling, boneshatter, { s: 'Infernal Cry', sup: ['Tireless'] }, herald],
    strike: [rolling, boneshatter, { ...perfect, isNew: 'New' }, { s: 'Infernal Cry', sup: ['Tireless'] }, herald],
    shatter: [rolling, boneshatter, perfect, { ...earthshatter, isNew: 'New' }, cry, { ...leap, isNew: 'New' }, heraldRed],
    sunder: [
      { s: 'Sunder', sup: ['Fist of War I', 'Aftershock I', 'Rapid Attacks I', 'Heavy Swing'], isNew: 'Replaces Rolling Slam', tip: 'In Act 4, Aftershock II and Rapid Attacks II take the place of the weaker ones. In Act 5, so does Fist of War III.' },
      { s: 'Forge Hammer', sup: ['Fire Attunement', 'Elemental Armament II'], isNew: 'Replaces Perfect Strike' },
      earthshatter, boneshatter, cry, leap, heraldRed,
      { s: 'Overwhelming Presence', sup: [], isNew: 'New' },
    ],
    maps: [
      { s: 'Sunder', sup: ['Fist of War III', 'Rapid Attacks II', 'Aftershock II', 'Heft', 'Heavy Swing'], tip: 'Far endgame: Atalui’s Bloodletting replaces Heavy Swing.' },
      { s: 'Forge Hammer', sup: ['Fist of War III', 'Fire Attunement', 'Elemental Armament II', 'Elemental Penetration', 'Rageforged II'] },
      { s: 'Earthshatter', sup: ['Rapid Attacks II', 'Seismic Upheaval', 'Aftershock II', 'Defy II'], tip: 'Far endgame: Vorana’s Siege replaces Seismic Upheaval.' },
      { s: 'Infernal Cry', sup: ['Raging Cry', 'Tireless', 'Cooldown Recovery II', 'Magnified Area II', 'Fire Mastery'] },
      { s: 'Ancestral Cry', sup: ['Prolonged Duration II', 'Elemental Armament II', 'Close Combat II', 'Fire Attunement', 'Immolate'], isNew: 'New' },
      leap,
      { s: 'Herald of Ash', sup: ['Magnified Area II', 'Fire Attunement', 'Elemental Armament II', 'Fire Exposure'] },
      { s: 'Overwhelming Presence', sup: ['Uhtred\'s Exodus'] },
      { s: 'Berserk', sup: ['Precision I'], isNew: 'New' },
    ],
  },
  spirit: {
    slam: 'Herald of Ash (30), after the King in the Mists.',
    strike: 'Herald of Ash (30).',
    shatter: 'Herald of Ash (30).',
    sunder: 'Herald of Ash (30), then Overwhelming Presence (30) once Ignagduk is dead.',
    maps: 'Herald of Ash, Overwhelming Presence and Berserk with Precision I: 100 together, which the quest rewards give.',
  },
  asc: [
    ['1st', 'Trial of the Sekhemas, Act 2', 'Earthbreaker', 'Your slams can cause an aftershock.'],
    ['2nd', 'Trial of Chaos, Act 3', 'Ancestral Empowerment', 'Every second slam is boosted.'],
    ['3rd', 'Level 60+ trial', 'Colossal Capacity', 'More room in your bags. It opens the way to the next one.'],
    ['4th', 'Level 75+ trial', 'Hulking Form', 'Your small passives count half again as much.'],
  ],
  anoint: 'Amulet anoint: Honed Blade, on the amulet you keep in maps.',
  rot: {
    slam: {
      'Packs': [['Rolling Slam', 'spam']],
      'Rares': [['Rolling Slam'], ['Boneshatter', 'when primed for stun']],
      'Bosses': [['Infernal Cry'], ['Rolling Slam'], ['Boneshatter', 'when primed for stun']],
      'Danger': [['Dodge roll']],
    },
    strike: {
      'Packs': [['Rolling Slam', 'spam']],
      'Rares': [['Rolling Slam'], ['Boneshatter', 'when primed for stun']],
      'Bosses': [['Infernal Cry'], ['Perfect Strike', 'release on the flash'], ['Boneshatter', 'when primed for stun']],
      'Danger': [['Dodge roll']],
    },
    shatter: {
      'Packs': [['Rolling Slam', 'spam']],
      'Rares': [['Earthshatter'], ['Infernal Cry', 'to burst it']],
      'Bosses': [['Earthshatter'], ['Infernal Cry', 'to burst it'], ['Perfect Strike', 'release on the flash'], ['Boneshatter', 'when primed for stun']],
      'Danger': [['Dodge roll'], ['Leap Slam']],
    },
    sunder: {
      'Packs': [['Sunder', 'spam']],
      'Rares': [['Sunder'], ['Boneshatter', 'when primed for stun']],
      'Bosses': [['Forge Hammer'], ['Earthshatter'], ['Infernal Cry', 'breaks both'], ['Boneshatter', 'when primed for stun']],
      'Danger': [['Dodge roll'], ['Leap Slam']],
    },
    maps: {
      'Packs': [['Sunder', 'spam']],
      'Rares': [['Sunder', 'spam']],
      'Bosses': [['Ancestral Cry', 'when ready'], ['Forge Hammer'], ['Earthshatter'], ['Infernal Cry', 'breaks both'], ['Sunder']],
      'Danger': [['Dodge roll'], ['Leap Slam']],
    },
  },
  gear: {
    slam: { note: 'Damage first: change your mace every 5 to 7 levels.', slots: { 'Weapon (two-handed mace)': ['Highest damage per second'], ...early } },
    strike: { note: 'Damage first: change your mace every 5 to 7 levels.', slots: { 'Weapon (two-handed mace)': ['Highest damage per second', '2 runes'], ...early } },
    shatter: { note: 'Damage first: change your mace every 5 to 7 levels.', slots: { 'Weapon (two-handed mace)': ['Highest damage per second', '2 runes'], ...early } },
    sunder: { note: 'New mace at level 33. After Blood Magic at level 50 you have no mana, so a mana flask does nothing.', slots: {
      'Weapon (two-handed mace)': ['Highest damage per second', '2 runes'], 'Gloves': ['Flat damage', '+ Level of Melee Skills'], 'Helmet, body': ARMOUR,
      'Boots': ['Movement speed', 'Life', 'Resistances'], 'Rings ×2': ['Flat damage', 'Life', 'Resistances'], 'Amulet': ['+ Level of Melee Skills', 'Life'], 'Belt': ['Life', 'Strength', 'Resistances'],
    } },
    maps: { note: 'Resistances first, then the mace.', slots: {
      'Weapon (two-handed mace)': ['As much physical damage as you can pay for', '+ Level of Melee or Attack Skills'], 'Gloves': ['+ Level of Melee Skills', 'Added physical and fire damage'],
      'Rings ×2': ['Added damage', 'Life leech on one ring or the gloves', 'Dexterity and Intelligence'], 'Amulet': ['+ Level of Melee Skills', 'Life', 'All attributes'],
      'Helmet, body, boots': ['Life', 'Resistances', 'Armour', '% of Armour also applies to Elemental Damage'], 'Belt': ['Life', 'Strength', 'Resistances'], 'Jewels': ['Melee damage', 'Armour'],
    } },
  },
  uniques: [
    ['Hrimnor\'s Hymn', 'Oak Greathammer', 4, 'Campaign', 'Strong', 'Any rare two-handed mace'],
    ['Thrillsteel', 'Spired Greathelm', 27, 'From level 27', 'Optional', 'A rare helmet with life'],
    ['Ryslatha\'s Coil', 'Ornate Belt', 31, 'Start of maps', 'Optional', 'A rare belt with life'],
    ['Tidebreaker', 'Pointed Maul', 45, 'Late campaign', 'Optional', 'A rare maul with more damage'],
    ['Heart of the Well', 'Diamond', '—', 'Endgame', 'Optional', 'A Ruby with melee damage'],
  ],
  targets: ['Fire, cold, lightning at 75%', 'Strength from belt and rings: a Massive Greathammer needs 163, and you have 135 at level 77', 'Boots with movement speed, always'],
  why: [
    { text: 'Tier A in the averaged launch tier lists, and rated Medium.', source: ['https://www.pacestat.com/poe2', 'PaceStat, 22 Dec'] },
    { text: 'It needs no unique. Starter gear costs about 53 Exalted.', source: [GUIDE, 'Titan guide, 16 Dec'] },
    { text: 'One passive tree from level 1 to 100, so you never pay for refunds.', source: [PLANNER, 'Passive tree, 23 Dec'] },
    { text: 'Popular: 3,925 Titans at level 90 and up play it. That shows how many like it, not how strong it is.', source: RAIDRELAY },
    { text: 'Against it: the campaign is slow until Sunder at level 31.', source: [GUIDE, 'Titan guide, 16 Dec'] },
  ],
  sources: [
    [GUIDE, 'Sunder Titan guide, 16 Dec'],
    ['https://conquestcapped.com/guides/path-of-exile-2/warrior-leveling/', 'Warrior leveling, 12 Dec'],
    [PLANNER, 'Passive tree and endgame gems by Path of Evening, 23 Dec'],
    ['https://mobalytics.gg/poe-2/builds/titan-sunder-slammer-ulfhednar', 'Sunder build by Ulfhednar, 21 Dec'],
    ['https://mobalytics.gg/poe-2/profile/imexile/builds/1-0-sunder-titan-campaign', 'Sunder campaign build by Imexile, 19 Dec'],
    ['https://raidrelay.com/poe-2-leveling-builds', 'Leveling gems, 24 Dec'],
    ['https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/blob/cce19dd/src/Data/Gems.lua', 'Gem data: Path of Building, patch 1.0.1'],
  ],
  milestones: {
    act1: ['Start: Rolling Slam and Boneshatter', 'Lv 14: Perfect Strike for bosses'],
    act2: ['Ascend: Earthbreaker', 'Lv 22: Earthshatter and Leap Slam'],
    act3: ['Lv 31: Sunder replaces Rolling Slam', 'Ascend: Ancestral Empowerment'],
    act4: ['Lv 50: Blood Magic, your skills cost Life'],
    act5: ['Fix resistances before Act 6'],
    act6: ['3rd Ascendancy: Colossal Capacity'],
    maps: ['Lv 65: the mapping gems, with Ancestral Cry and Berserk', '4th Ascendancy: Hulking Form'],
  },
  stageNotes: { sunder: { text: 'No guide lists the supports between level 31 and 64 level by level. This order is our own, from the endgame set and the level of each gem.', source: [PLANNER, 'Endgame gems, 23 Dec'] } },
  fightNote: 'Throw the hammer and Earthshatter next to the boss, then shout: the cry breaks both. Use Boneshatter when the boss is primed for stun.',
  weaponNote: 'Compare maces by the damage Sunder shows with each. Up to level 30, look at Rolling Slam.',
  attributes: {
    title: 'Can I equip this mace?', note: 'Two-handed maces only need Strength.',
    multiplier: 1, reductions: [],
    bases: [['Oak Greathammer (4)', 11, 0], ['Forge Maul (11)', 23, 0], ['Studded Greatclub (16)', 31, 0], ['Cultist Greathammer (22)', 41, 0], ['Temple Maul (28)', 52, 0], ['Leaden Greathammer (33)', 60, 0], ['Crumbling Maul (38)', 68, 0], ['Pointed Maul (45)', 80, 0], ['Greatmace (54)', 96, 0], ['Giant Maul (61)', 108, 0], ['Aberrant Sledge (70)', 163, 0], ['Massive Greathammer (77)', 163, 0]],
  },
};
