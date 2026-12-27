import type { Build, Slot } from '../../lib/types.ts';

// Sources: guides for patch 1.0 and 1.0.1 listed at the end, and Path of Building 2 game data.
// Change what this build recommends only when a source for 1.0 or later supports it, and tell the owner.
const GUIDE = 'https://conquestcapped.com/guides/path-of-exile-2/minion-infernalist-build/';
const PLANNER = 'https://www.poebuilds.cc/poe2/build/jH7PA8fXtL0';
const MINIONS: [string, string] = [GUIDE, 'Minion Infernalist guide, 16 Dec'];
const LEVELING: [string, string] = ['https://ninthskygames.com/en/poe2/guides/infernalist-minion-leveling', 'Minion leveling, 20 Dec'];
const KAMI: [string, string] = ['https://kami-labs.fr/en/path-of-exile-2/tier-list-de-poe2-1-0-croisee/', 'Kami Labs, 17 Dec'];

// Gems that stay the same over several stages.
const essence: Slot = { s: 'Essence Drain', sup: ['Swift Affliction I', 'Minion Pact I'] };
const contagion: Slot = { s: 'Contagion', sup: ['Unleash', 'Magnified Area I'] };
const unearth: Slot = { s: 'Unearth', sup: ['Brutality II', 'Feeding Frenzy II', 'Minion Mastery'] };
const offering: Slot = { s: 'Pain Offering', sup: ['Meat Shield II', 'Elemental Army'] };
const OWN = 'The guides’ support gems ask for far more Strength and Dexterity than this class has. We kept the ones you can carry and filled the rest with blue ones. That part is our own call.';

export const witch: Build = {
  // id is the saved-progress key and the name in src/data/paths. Never change it.
  id: 'witch', slug: 'minion-infernalist', classId: 'witch', ascendancyId: 'infernalist', color: '#e07a5f',
  cls: 'Witch', ascendancy: 'Infernalist', name: 'Spectre Minions', pick: false,
  facts: [['Weapon', 'Sceptre and focus'], ['Damage', 'Your minions'], ['Main skill', 'Spectres from 42'], ['Difficulty', 'Easy'], ['Core unique', 'None']],
  planner: PLANNER,
  guide: GUIDE,
  stages: [
    { id: 'snipers', from: 1, to: 15, name: 'Skeletons' },
    { id: 'magus', from: 16, to: 41, name: 'Demon Magus' },
    { id: 'spectres', from: 42, to: 64, name: 'Vaal Guards' },
    { id: 'maps', from: 65, to: 100, name: 'Plague Harvesters' },
  ],
  skills: {
    'Contagion': { t: 1, lv: 1, attr: '', role: 'Spreads, to 41', what: 'A sickness that jumps to nearby enemies.' },
    'Unearth': { t: 1, lv: 1, attr: '', role: 'Extra minions', what: 'Turns corpses into short-lived skeletons.' },
    'Skeletal Sniper': { t: 1, lv: 1, attr: '', role: 'Main damage to 41', what: 'Skeleton archers.' },
    'Skeletal Warrior': { t: 0, lv: 0, attr: '', role: 'Front line', what: 'Skeletons that draw enemies. Comes with a Rattling Sceptre.' },
    'Flame Wall': { t: 1, lv: 1, attr: '', role: 'Makes Raging Spirits', what: 'A wall of fire.' },
    'Essence Drain': { t: 3, lv: 6, attr: '14 Int', role: 'Your own damage, to 41', what: 'Chaos damage over time. Contagion spreads it.' },
    'Living Bomb': { t: 3, lv: 6, attr: '14 Int', role: 'Makes Raging Spirits in maps', what: 'A seed in an enemy that explodes.' },
    'Ravenous Swarm': { t: 4, lv: 10, attr: '21 Int', role: 'Spirit minions', what: 'Insects that bite and can’t be killed.' },
    'Raging Spirits': { t: 4, lv: 10, attr: '21 Int', role: 'Spirit minions', what: 'Your fire spells also call flaming skulls.' },
    'Convalescence': { t: 4, lv: 10, attr: '21 Int', role: 'Spirit heal', what: 'Press it: your energy shield recharges now.' },
    'Pain Offering': { t: 5, lv: 14, attr: '28 Int', role: 'Boss buff', what: 'Spikes a skeleton: your minions near it hit harder.' },
    'Bonestorm': { t: 5, lv: 14, attr: '28 Int', role: 'Inside the Demon Magus', what: 'Bone spikes that explode.' },
    'Profane Ritual': { t: 7, lv: 22, attr: '41 Int', role: 'Inside the Demon Magus', what: 'Burns a circle around a corpse.' },
    'Bind Spectre': { t: 7, lv: 22, attr: '41 Int', role: 'Main damage from 42', what: 'Bind the corpse of a monster, and it fights for you.' },
    'Vulnerability': { t: 7, lv: 22, attr: '41 Int', role: 'Curse', what: 'Hits ignore part of the enemy’s armour.' },
    'Lightning Warp': { t: 9, lv: 31, attr: '57 Int', role: 'Inside the Demon Magus', what: 'Explodes weakened enemies and corpses.' },
    'Ball Lightning': { t: 11, lv: 41, attr: '74 Int', role: 'Inside the Demon Magus', what: 'A slow orb of lightning.' },
    'Skeletal Storm Mage': { t: 11, lv: 41, attr: '74 Int', role: 'Spirit minion', what: 'A skeleton that calls lightning.' },
    'Demon Magus': { t: 0, lv: 0, attr: '', role: 'Ascendancy', what: 'A demon that casts the spells you put in it.' },
    'Summon Infernal Hound': { t: 0, lv: 0, attr: '', role: 'Ascendancy', what: 'A hound that sets enemies on fire.' },
  },
  loadout: {
    snipers: [
      contagion, essence,
      { s: 'Skeletal Sniper', sup: ['Brutality I', 'Last Gasp'] },
      { s: 'Unearth', sup: [] },
      { s: 'Ravenous Swarm', sup: [], tip: 'Its supports need Strength, which comes later.' },
      { s: 'Skeletal Warrior', sup: ['Sacrificial Lamb I'], tip: 'Raise the skeleton count in the skill panel.' },
    ],
    magus: [
      { s: 'Demon Magus', inside: 'Bonestorm', sup: ['Loyalty'], isNew: 'After 1st Ascendancy', tip: 'Put your Bonestorm gem in its first socket.' },
      { s: 'Skeletal Sniper', sup: ['Brutality I', 'Last Gasp', 'Feeding Frenzy I'] },
      { s: 'Ravenous Swarm', sup: ['Armour Demolisher I', 'Overabundance I', 'Brutality II'] },
      { s: 'Raging Spirits', sup: ['Fire Attunement'], isNew: 'New' },
      { s: 'Flame Wall', sup: [], isNew: 'New' },
      contagion, essence,
      { s: 'Unearth', sup: ['Feeding Frenzy I'] },
      { s: 'Pain Offering', sup: ['Elemental Army'], isNew: 'New' },
      { s: 'Skeletal Warrior', sup: ['Sacrificial Lamb I'] },
    ],
    spectres: [
      { s: 'Bind Spectre', sup: ['Multishot II', 'Brutality II', 'Feeding Frenzy II', 'Heft'], isNew: 'Replaces Skeletal Sniper', tip: 'Bind a Vaal Guard that throws grenades, from Utzaal.' },
      { s: 'Ravenous Swarm', sup: ['Brutality II', 'Armour Demolisher II', 'Overabundance II'] },
      { s: 'Demon Magus', inside: ['Bonestorm', 'Profane Ritual'], sup: ['Loyalty'] },
      unearth, offering,
      { s: 'Skeletal Warrior', sup: ['Meat Shield I'] },
    ],
    maps: [
      { s: 'Bind Spectre', sup: ['Impale', 'Rage III', 'Brutality II', 'Feeding Frenzy II', 'Muster'], tip: 'Bind a Plague Harvester once you have the Spirit for three of them.' },
      { s: 'Ravenous Swarm', sup: ["Uruk's Smelting", 'Brutality II', 'Overabundance II', 'Rage III', 'Heavy Swing'], tip: 'Armour Demolisher II until you own Uruk’s Smelting.' },
      unearth, offering,
      { s: 'Demon Magus', inside: ['Lightning Warp', 'Ball Lightning'], sup: ['Loyalty'] },
      { s: 'Raging Spirits', sup: ['Fire Attunement', 'Elemental Penetration'], isNew: 'Back again' },
      { s: 'Living Bomb', sup: [], isNew: 'New', tip: 'Keep this gem at level 3.' },
      { s: 'Vulnerability', sup: [], isNew: 'New' },
      { s: 'Convalescence', sup: ['Rapid Casting II'], isNew: 'At about 3,000 energy shield' },
      { s: 'Skeletal Storm Mage', sup: ['Feeding Frenzy II', 'Elemental Penetration'], isNew: 'New', tip: 'One is enough.' },
      { s: 'Summon Infernal Hound', sup: ['Hulking Minions', 'Ignite III'], isNew: 'After 4th Ascendancy' },
    ],
  },
  spirit: {
    snipers: 'Your sceptre gives 100. Ravenous Swarm (30) first, then two Skeletal Warriors, then Snipers with the rest.',
    magus: 'Ravenous Swarm (30), Raging Spirits (30), two Skeletal Warriors, then Snipers with the rest.',
    spectres: 'Ravenous Swarm (30), then as many Vaal Guards as fit. Sources disagree on their cost, so read it on the corpse before you bind.',
    maps: 'Three Plague Harvesters (84 each), Ravenous Swarm (30), Raging Spirits (30), one Skeletal Storm Mage, then Convalescence (30).',
  },
  asc: [
    ['1st', 'Trial of the Sekhemas, Act 2', "Vassal of K'Tash", 'Grants Demon Magus: a second caster.'],
    ['2nd', 'Trial of Chaos, Act 3', 'Altered Flesh', 'Part of physical, cold and lightning hits turns into fire. Cap fire resistance and you take less.'],
    ['3rd', 'Level 60+ trial', "Beidat's Will", 'Takes 33% of your life. Gives 1 Spirit per 25 life: more spectres.'],
    ['4th', 'Level 75+ trial', 'Loyal Hellhound', 'Grants Summon Infernal Hound.'],
  ],
  mastery: 'No weapon swapping. Spend weapon set points on the same passives in both sets.',
  anoint: 'Amulet anoint: Warlord Leader, from level 65.',
  rot: {
    snipers: {
      'Packs': [['Contagion'], ['Essence Drain', 'on the sick one'], ['Unearth', 'on corpses']],
      'Rares': [['Contagion'], ['Essence Drain'], ['Unearth', 'on corpses']],
      'Bosses': [['Contagion'], ['Essence Drain'], ['Repeat', 'from far away']],
      'Danger': [['Dodge roll']],
    },
    magus: {
      'Packs': [['Contagion'], ['Essence Drain', 'on the sick one'], ['Flame Wall'], ['Unearth', 'on corpses']],
      'Rares': [['Pain Offering'], ['Flame Wall', 'under it'], ['Essence Drain']],
      'Bosses': [['Pain Offering', 'beside your minions'], ['Flame Wall', 'under the boss'], ['Essence Drain']],
      'Danger': [['Dodge roll']],
    },
    spectres: {
      'Packs': [['Walk in', 'your minions fight'], ['Unearth', 'on corpses']],
      'Rares': [['Pain Offering'], ['Unearth', 'on corpses']],
      'Bosses': [['Pain Offering', 'beside your minions'], ['Unearth', 'on corpses'], ['Repeat']],
      'Danger': [['Dodge roll']],
    },
    maps: {
      'Packs': [['Walk in', 'your minions fight'], ['Unearth', 'on corpses']],
      'Rares': [['Vulnerability', 'if it is tough'], ['Pain Offering'], ['Living Bomb']],
      'Bosses': [['Vulnerability', 'under it'], ['Pain Offering', 'beside your minions'], ['Living Bomb', 'again after each blast']],
      'Danger': [['Dodge roll'], ['Convalescence', 'when your shield is low']],
    },
  },
  gear: {
    snipers: { note: 'Minion levels first.', slots: {
      'Sceptre': ['Rattling Sceptre', '+ Level of Minion Skills', 'Spirit'], 'Other hand (wand)': ['Spell damage', '+ Level of Spell Skills'], 'Helmet, gloves, boots': ['Energy shield', 'Life', 'Resistances'], 'Body armour': ['Spirit', 'Energy shield'],
      'Rings ×2, amulet': ['Life', 'Resistances', 'Intelligence'], 'Charm': ['Sapphire, for Count Geonor'],
    } },
    magus: { note: 'The new sceptre comes first: every minion uses its levels.', slots: {
      'Sceptre': ['+ Level of Minion Skills', 'Spirit'], 'Other hand (wand)': ['+ Level of Spell Skills', 'Spell damage'], 'Helmet, gloves': ['Energy shield', 'Life', 'Resistances'], 'Body armour': ['Spirit', 'Energy shield'],
      'Boots': ['Movement speed'], 'Rings ×2, belt': ['13 Strength together, until level 28', '5 Dexterity', 'Life', 'Resistances'], 'Charm': ['Topaz, for Jamanra'],
    } },
    spectres: { note: 'Put the wand away and hold a focus.', slots: {
      'Sceptre': ['+ Level of Minion Skills', 'Spirit'], 'Focus': ['+ Level of Minion Skills', 'Energy shield', 'Resistances'], 'Helmet': ['+ Level of Minion Skills', 'Energy shield'], 'Body armour': ['Spirit', 'Energy shield', 'Life'],
      'Boots': ['Movement speed', 'Life'], 'Amulet': ['Solar Amulet, for Spirit', '+ Level of Minion Skills'], 'Rings ×2, belt': ['Resistances', 'Life', '5 Dexterity'],
    } },
    maps: { note: 'Minion levels and Spirit first, then energy shield and life.', slots: {
      'Sceptre': ['+ Level of Minion Skills', 'Allies deal more damage', 'Spirit'], 'Focus': ['Energy shield', '+ Level of Minion Skills', 'Resistances'], 'Helmet': ['+ Level of Minion Skills', 'Energy shield', 'Life'],
      'Body armour': ['Energy shield', 'Spirit', 'Life'], 'Boots': ['Bones of Ullr'], 'Amulet': ['+ Level of Minion Skills', 'Spirit'], 'Rings ×2, belt': ['Resistances', 'Life', 'Energy shield', '5 Dexterity'],
      'Jewels': ['Minion damage', 'Energy shield', 'Minion attack speed'], 'Runes': ['Sceptre: Primate Idol', 'Helmet: Idol of Ralakesh', 'Other armour: resistances'],
    } },
  },
  uniques: [
    ['Bones of Ullr', 'Lattice Sandals', 16, 'Leveling and maps', 'Strong', 'Rare boots with movement speed'],
    ['The Dark Defiler', 'Rattling Sceptre', 1, 'Leveling', 'Optional', 'A sceptre with + minion levels'],
    ['Carrion Call', 'Engraved Focus', 16, 'Leveling', 'Optional', 'A rare focus'],
    ['Enfolding Dawn', 'Pilgrim Vestments', 1, 'Leveling', 'Optional', 'A body armour with Spirit'],
    ['Prism Guardian', 'Intricate Crest Shield', 65, 'Mapping', 'Optional', 'A rare focus'],
    ['Prism of Belief', 'Diamond', 65, 'Buy it last', 'Optional', 'A rare Sapphire'],
  ],
  targets: ['Fire resistance to 75% first, then cold and lightning', 'Energy shield and life on every armour piece', 'About 3,000 energy shield before you add Convalescence', 'Boots with movement speed, always'],
  why: [
    { text: 'Very easy to play: your minions fight, and they stand between you and the enemy.', source: MINIONS },
    { text: 'Cheap to start: about 74 Exalted Orbs, with no required unique.', source: MINIONS },
    { text: 'Maxroll rates a similar army of spectres, skeletons and a Demon Magus A.', source: KAMI },
    { text: 'Against it: the spectres only come in Act 3, and the best gear costs about 33 Divine Orbs.', source: MINIONS },
    { text: 'Also against it: no tier list rates this spectre version alone. The S-tier minion Witch there plays Burning Skeletons.', source: ['https://www.pacestat.com/poe2', 'PaceStat, 22 Dec'] },
  ],
  sources: [
    MINIONS,
    LEVELING,
    [PLANNER, 'Infernalist by FIDISTI, 19 Dec'],
    ['https://ninthskygames.com/en/poe2/guides/ravenous-swarm-infernalist', 'Ravenous Swarm guide, 22 Dec'],
    ['https://www.poe-vault.com/poe2/witch/infernalist/minion-leveling-build', 'Minion leveling by PoE Vault, 11 Dec'],
    ['https://www.poe-vault.com/poe2/witch/infernalist/spectre-build-guide', 'Spectre guide by PoE Vault, 13 Dec'],
    ['https://allthings.how/?p=418120', 'How to bind a spectre, 22 Dec'],
    ['https://conquestcapped.com/guides/path-of-exile-2/anoint/', 'Anoint guide, 17 Dec'],
    ['https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/blob/cce19dd/src/Data/Gems.lua', 'Gem data: Path of Building, patch 1.0.1'],
  ],
  milestones: {
    act1: ['Lv 6: Essence Drain', 'King in the Mists: Ravenous Swarm'],
    act2: ["Ascend: Vassal of K'Tash", 'Lost City: Raging Spirits'],
    act3: ['Utzaal: your first Vaal Guard', 'Ascend: Altered Flesh'],
    act4: ['More Vaal Guards as your Spirit grows'],
    act5: ['+40 Spirit: another Vaal Guard'],
    act6: ["3rd Ascendancy: Beidat's Will (lv 60+)"],
    maps: ['Lv 65: change the tree', 'Three Plague Harvesters', '4th Ascendancy: Loyal Hellhound'],
  },
  respecNote: { level: 65, text: 'A small change: six refunds for about 11,000 gold.' },
  stageNotes: {
    snipers: { text: OWN, source: LEVELING },
    magus: { text: OWN, source: LEVELING },
    spectres: { text: OWN, source: LEVELING },
    maps: { text: OWN, source: MINIONS },
  },
  fightNote: 'Stay behind your minions: they block for you. Cast Pain Offering again when the spike breaks.',
  noDps: true,
  weaponNote: 'Your sceptre’s own damage means nothing. Take the one with more + to minion skill levels, then more Spirit.',
  attributes: {
    title: 'Can I equip this sceptre?', note: 'Sceptres need Intelligence, and a few also need Strength.',
    multiplier: 1, reductions: [],
    bases: [['Rattling Sceptre (1)', 0, 0, 0], ['Lupine Sceptre (12)', 0, 0, 24], ['Ochre Sceptre (21)', 0, 0, 40], ['Devouring Sceptre (33)', 0, 0, 60], ['Devotional Sceptre (45)', 26, 0, 63], ['Wrath Sceptre (49)', 0, 0, 87], ['Aromatic Sceptre (54)', 0, 0, 96], ['Chronal Sceptre (58)', 0, 0, 102], ['Hallowed Sceptre (61)', 0, 0, 108]],
  },
};
