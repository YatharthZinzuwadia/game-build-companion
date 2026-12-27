import type { Build, Slot } from '../../lib/types.ts';

// Sources: guides for patch 1.0 and 1.0.1 listed at the end, and Path of Building 2 game data.
// Change what this build recommends only when a source for 1.0 or later supports it, and tell the owner.
const GUIDE = 'https://conquestcapped.com/guides/path-of-exile-2/spark-comet-stormweaver-build/';
const PLANNER = 'https://exilesbase.com/poe2/build/spark-comet-stormweaver-league-starter-0uuHnLQUMx';
const SPARK: [string, string] = [GUIDE, 'Spark Comet guide, 13 Dec'];
const CREATOR: [string, string] = ['https://mobalytics.gg/poe-2/profile/animeprincess/builds/1-0-spark-comet-stormweaver-ultimate-endgame-guide', 'Endgame guide by anime princess, 24 Dec'];
const STEPS: [string, string] = ['https://ninthskygames.com/en/poe2/guides/spark-comet-stormweaver', 'Spark Comet by Ninth Sky Games, 22 Dec'];
const KAMI: [string, string] = ['https://kami-labs.fr/en/path-of-exile-2/builds-path-of-exile-2/build-magicienne-spark-comet-stormweaver-saison-1-0/', 'Kami Labs, 25 Dec'];

const sigil: Slot = { s: 'Sigil of Power', set: 'II', sup: [], tip: 'It comes with a Chiming Staff. Hold one in weapon set II from level 25.' };
// Cold Spark, with and without Comet. Only the last Spirit skill differs.
const cold: Slot[] = [
  { s: 'Spark', set: 'I', sup: ['Controlled Destruction', 'Rapid Casting II', 'Considered Casting', 'Rising Tempest', 'Ice Bite II'], tip: 'Swap Controlled Destruction for Vilenta’s Propulsion once you own it.' },
  { s: 'Orb of Storms', set: 'I', sup: ['Unleash', 'Overabundance II', 'Considered Casting', 'Arcane Surge'] },
  { s: 'Firestorm', set: 'I', sup: ['Rapid Casting II', 'Controlled Destruction', 'Rising Tempest', 'Fire Mastery'] },
  { s: 'Mana Tempest', set: 'I', sup: ['Rapid Casting II', 'Cooldown Recovery II', 'Efficiency II'] },
  { s: 'Frost Bomb', set: 'II', sup: ['Potent Exposure', 'Rapid Casting II', 'Cooldown Recovery II'] },
  { s: 'Elemental Weakness', set: 'II', sup: ['Focused Curse', 'Expanse', 'Heightened Curse'] },
  { ...sigil, sup: ['Prolonged Duration II', 'Magnified Area II'], tip: 'It comes with your Chiming Staff in set II.' },
  { s: 'Mana Remnants', sup: ['Harmonic Remnants II', 'Abundant Remnants II', 'Remnant Potency'] },
];
const shield: Slot = { s: 'Convalescence', sup: ['Prolonged Duration II', 'Cooldown Recovery II'], isNew: 'New', tip: 'It is a Spirit skill with a button: press it when your shield is low.' };
const OWN = 'The skills are the guides’ own. Where their supports ask for more sockets or attributes than you have, we cut them down. That part is our own call.';

export const sorceress: Build = {
  // id is the saved-progress key and the name in src/data/paths. Never change it.
  id: 'sorceress', slug: 'spark-comet-stormweaver', classId: 'sorceress', ascendancyId: 'stormweaver', color: '#6fb7e9',
  cls: 'Sorceress', ascendancy: 'Stormweaver', name: 'Spark Comet', pick: false,
  facts: [['Weapon', 'Staff'], ['Damage', 'Fire, then cold from 75'], ['Main skill', 'Ember Fusillade, then Spark from 75'], ['Difficulty', 'Medium'], ['Core unique', 'Call of the Brotherhood (cheap, at 75)']],
  planner: PLANNER,
  guide: GUIDE,
  stages: [
    { id: 'opening', from: 1, to: 13, name: 'Spark' },
    { id: 'fusillade', from: 14, to: 40, name: 'Ember Fusillade' },
    { id: 'storm', from: 41, to: 74, name: 'Firestorm' },
    { id: 'spark', from: 75, to: 89, name: 'Cold Spark' },
    { id: 'comet', from: 90, to: 100, name: 'Comet' },
  ],
  skills: {
    'Spark': { t: 1, lv: 1, attr: '', role: 'Main damage to 13, and from 75', what: 'Sparks that wander along the ground.' },
    'Contagion': { t: 1, lv: 1, attr: '', role: 'Packs, to 13', what: 'A sickness that jumps to nearby enemies when its host dies.' },
    'Frost Bomb': { t: 1, lv: 1, attr: '', role: 'Lowers resistances', what: 'An orb that weakens enemies, then bursts.' },
    'Flame Wall': { t: 1, lv: 1, attr: '', role: 'Early damage, to 13', what: 'A wall of fire. Sparks that fly through it add fire damage.' },
    'Mana Remnants': { t: 4, lv: 10, attr: '21 Int', role: 'Spirit: mana', what: 'Enemies you kill may drop mana to pick up.' },
    'Arctic Armour': { t: 4, lv: 10, attr: '21 Int', role: 'Spirit: defence, to 74', what: 'An icy shell that bites back at melee hits.' },
    'Orb of Storms': { t: 5, lv: 14, attr: '28 Int', role: 'Damage while you dodge', what: 'An orb that zaps nearby enemies.' },
    'Ember Fusillade': { t: 5, lv: 14, attr: '28 Int', role: 'Main damage, 14 to 74', what: 'Embers that hang above you, then fire together.' },
    'Elemental Weakness': { t: 7, lv: 22, attr: '41 Int', role: 'Curse', what: 'Lowers elemental resistances in an area.' },
    'Mana Tempest': { t: 7, lv: 22, attr: '41 Int', role: 'Damage boost', what: 'A storm that powers up your spells while you stand in it.' },
    'Sigil of Power': { t: 0, lv: 0, attr: '', role: 'Boss buff', what: 'Stand in it for more spell damage. Comes with a Chiming Staff.' },
    'Siphon Elements': { t: 8, lv: 26, attr: '48 Int', role: 'Spirit: infusions', what: 'Freeze, shock or ignite can leave an orb that powers up a spell.' },
    'Firestorm': { t: 11, lv: 41, attr: '74 Int', role: 'Boss damage', what: 'Fire bolts rain on an area.' },
    'Convalescence': { t: 4, lv: 10, attr: '21 Int', role: 'Spirit: shield, from 75', what: 'Press it: your energy shield recharges now.' },
    'Cast on Elemental Ailment': { t: 14, lv: 58, attr: '103 Int', role: 'Spirit: casts Comet for you', what: 'Casts the spells inside it when you freeze, shock or ignite.' },
    'Snap': { t: 3, lv: 6, attr: '14 Int', role: 'Inside Cast on Elemental Ailment', what: 'Bursts an ailment into a blast.' },
    'Comet': { t: 11, lv: 41, attr: '74 Int', role: 'Inside Cast on Elemental Ailment', what: 'A huge block of ice from the sky.' },
  },
  loadout: {
    opening: [
      { s: 'Spark', sup: ['Unleash', 'Controlled Destruction', 'Rapid Casting I'] },
      { s: 'Contagion', sup: ['Magnified Area I', 'Rapid Casting I'] },
      { s: 'Frost Bomb', sup: ['Rapid Casting I'] },
      { s: 'Flame Wall', sup: ['Prolonged Duration I'] },
      { s: 'Mana Remnants', sup: [], isNew: 'From the King in the Mists' },
    ],
    fusillade: [
      { s: 'Ember Fusillade', set: 'I', sup: ['Compressed Duration I', 'Swift Affliction I', 'Rising Tempest'], isNew: 'Replaces Spark' },
      { s: 'Orb of Storms', set: 'I', sup: ['Overabundance I', 'Unleash', 'Considered Casting'], isNew: 'New' },
      { s: 'Mana Tempest', set: 'I', sup: ['Efficiency I'], isNew: 'New' },
      { s: 'Frost Bomb', set: 'II', sup: ['Potent Exposure', 'Rapid Casting I'] },
      { s: 'Elemental Weakness', set: 'II', sup: ['Focused Curse', 'Expanse'], isNew: 'New' },
      sigil,
      { s: 'Mana Remnants', sup: ['Harmonic Remnants I'], tip: 'Harmonic Remnants II from Act 3.' },
      { s: 'Arctic Armour', sup: [], isNew: 'After Ignagduk, Act 3' },
    ],
    storm: [
      { s: 'Ember Fusillade', set: 'I', sup: ['Compressed Duration II', 'Swift Affliction I', 'Rising Tempest', 'Rapid Casting II'] },
      { s: 'Orb of Storms', set: 'I', sup: ['Overabundance II', 'Unleash', 'Considered Casting', 'Efficiency II'] },
      { s: 'Firestorm', set: 'I', sup: ['Rising Tempest', 'Controlled Destruction', 'Considered Casting', 'Deliberation'], isNew: 'New' },
      { s: 'Mana Tempest', set: 'I', sup: ['Efficiency II', 'Mobility'] },
      { s: 'Frost Bomb', set: 'II', sup: ['Potent Exposure', 'Rapid Casting II'] },
      { s: 'Elemental Weakness', set: 'II', sup: ['Focused Curse', 'Expanse', 'Prolonged Duration II'] },
      sigil,
      { s: 'Mana Remnants', sup: ['Harmonic Remnants II', 'Remnant Potency'] },
      { s: 'Arctic Armour', sup: [] },
      { s: 'Siphon Elements', sup: ['Harmonic Remnants II', 'Clarity I'], isNew: 'In Act 6, with 90 Spirit' },
    ],
    spark: [...cold, shield, { s: 'Siphon Elements', sup: ['Harmonic Remnants II', 'Clarity I'] }],
    comet: [
      { s: 'Cast on Elemental Ailment', inside: ['Snap', 'Comet'], sup: ['Elemental Focus', 'Spell Cascade'], isNew: 'Replaces Siphon Elements', tip: 'Put Snap in the first socket and Comet in the second. Add Uhtred’s Augury in a fifth.' },
      ...cold, { ...shield, isNew: undefined },
    ],
  },
  spirit: {
    opening: 'Mana Remnants (30), once the King in the Mists is dead.',
    fusillade: 'Mana Remnants (30). In Act 3, after Ignagduk, add Arctic Armour (30).',
    storm: 'Mana Remnants and Arctic Armour. In Act 6 add Siphon Elements: 30 each, 90 of your 100.',
    spark: 'Mana Remnants, Siphon Elements and Convalescence: 30 each, 90 in total.',
    comet: 'Mana Remnants (30), Convalescence (30) and Cast on Elemental Ailment (100): 160 in total. The campaign gives 100, so 60 comes from gear.',
  },
  asc: [
    ['1st', 'Trial of the Sekhemas, Act 2', 'Constant Gale', 'You always have Arcane Surge: faster casts and more mana.'],
    ['2nd', 'Trial of Chaos, Act 3', 'Storm\'s Recollection', 'Mana orbs come to you from further away, and return once after you pick them up.'],
    ['3rd', 'Level 60+ trial', 'Strike Twice', 'Enemies can carry two of your shocks at once.'],
    ['4th', 'Level 75+ trial', 'Shaper of Storms', 'All your hits can chill and shock. Comet needs it.'],
  ],
  mastery: 'Set I: your damage skills and your best staff. Set II: Frost Bomb, Elemental Weakness and Sigil of Power, with a Chiming Staff from 25. Before that, any spare staff. Spirit skills: both sets.',
  anoint: 'Amulet anoint: Conservative Casting, from level 65.',
  rot: {
    opening: {
      'Packs': [['Contagion'], ['Spark']],
      'Rares': [['Frost Bomb'], ['Spark']],
      'Bosses': [['Flame Wall', 'between you'], ['Frost Bomb'], ['Spark', 'through the wall']],
      'Danger': [['Dodge roll']],
    },
    fusillade: {
      'Packs': [['Orb of Storms'], ['Ember Fusillade', 'hold, then let go']],
      'Rares': [['Frost Bomb'], ['Orb of Storms'], ['Ember Fusillade']],
      'Bosses': [['Frost Bomb'], ['Orb of Storms', 'twice'], ['Ember Fusillade', '7 casts beside the orbs, then stop'], ['Repeat']],
      'Danger': [['Dodge roll']],
    },
    storm: {
      'Packs': [['Orb of Storms'], ['Mana Tempest'], ['Ember Fusillade']],
      'Rares': [['Elemental Weakness'], ['Frost Bomb'], ['Orb of Storms'], ['Ember Fusillade']],
      'Bosses': [['Sigil of Power', 'stand in it'], ['Elemental Weakness'], ['Frost Bomb'], ['Orb of Storms', 'twice'], ['Firestorm'], ['Mana Tempest'], ['Ember Fusillade']],
      'Danger': [['Dodge roll']],
    },
    spark: {
      'Packs': [['Orb of Storms'], ['Mana Tempest'], ['Spark']],
      'Rares': [['Elemental Weakness'], ['Frost Bomb'], ['Orb of Storms'], ['Spark']],
      'Bosses': [['Sigil of Power', 'stand in it'], ['Elemental Weakness'], ['Frost Bomb'], ['Orb of Storms'], ['Firestorm'], ['Mana Tempest'], ['Spark']],
      'Danger': [['Dodge roll'], ['Convalescence', 'when your shield is low']],
    },
    comet: {
      'Packs': [['Orb of Storms'], ['Mana Tempest'], ['Spark', 'Comet falls by itself']],
      'Rares': [['Elemental Weakness'], ['Frost Bomb'], ['Orb of Storms'], ['Spark']],
      'Bosses': [['Sigil of Power', 'stand in it'], ['Elemental Weakness'], ['Frost Bomb'], ['Orb of Storms'], ['Firestorm'], ['Mana Tempest'], ['Spark']],
      'Danger': [['Dodge roll'], ['Convalescence', 'when your shield is low']],
    },
  },
  rotNotes: {
    fusillade: { text: 'Don’t cast Orb of Storms in Ogham Manor or Traitor’s Passage: players reported that the game crashes there.', source: STEPS },
    storm: { text: 'While a boss can’t be hurt, set up Frost Bomb, Elemental Weakness and Sigil of Power.', source: STEPS },
    comet: { text: 'You never cast Comet or Snap yourself. A freeze, shock or ignite does it.', source: CREATOR },
  },
  gear: {
    opening: { note: 'Staff first: it is most of your damage.', slots: {
      'Staff': ['+ Level of Spell Skills', 'Spell damage', 'Cast speed'], 'Helmet, body, gloves, boots': ['Energy shield', 'Life', 'Resistances'], 'Rings ×2, amulet, belt': ['Life', 'Resistances', 'Intelligence'], 'Charm': ['Sapphire, for Count Geonor'],
    } },
    fusillade: { note: 'Upgrade the staff every act.', slots: {
      'Staff (set I)': ['+ Level of Spell Skills', 'Spell damage', 'Cast speed'], 'Staff (set II)': ['Chiming Staff, from level 25', '+ Level of Spell Skills'], 'Helmet, body, gloves': ['Energy shield', 'Life', 'Resistances'], 'Boots': ['Movement speed'],
      'Rings ×2, amulet, belt': ['Resistances', 'Life'], 'Charm': ['Topaz, for Jamanra'],
    } },
    storm: { note: 'Staff first, then resistances.', slots: {
      'Staff (set I)': ['+ Level of Spell Skills', 'Spell damage', 'Cast speed', 'Mana regeneration'], 'Staff (set II)': ['Chiming Staff', '+ Level of Spell Skills'], 'Helmet, body': ['Energy shield', 'Resistances'], 'Gloves': ['Energy shield', 'Life'],
      'Boots': ['Movement speed'], 'Rings ×2, amulet, belt': ['Resistances', 'Life'],
    } },
    spark: { note: 'Call of the Brotherhood first, then energy shield.', slots: {
      'Staff (set I)': ['+ Level of Spell Skills', 'Spell damage', 'Cast speed', 'Extra fire damage'], 'Staff (set II)': ['Chiming Staff', '+ Level of Spell Skills'], 'Ring 1': ['Call of the Brotherhood'], 'Ring 2': ['Resistances', 'Life'],
      'Amulet': ['+ Level of Spell Skills', 'Spirit', 'Resistances'], 'Body armour': ['Energy shield', 'Spirit', 'Resistances'], 'Helmet, gloves': ['Energy shield', 'Resistances', 'Intelligence'], 'Boots': ['Movement speed', 'Energy shield'],
      'Jewels': ['Spell damage', 'Energy shield', 'Cast speed'], 'Runes': ['Staff: Iron Runes', 'Armour: resistances'],
    } },
    comet: { note: 'Get 60 Spirit from gear, then more energy shield.', slots: {
      'Staff (set I)': ['+ Level of Spell Skills', 'Spell damage', 'Cast speed', 'Extra fire damage'], 'Staff (set II)': ['Chiming Staff', '+ Level of Spell Skills'], 'Ring 1': ['Call of the Brotherhood'], 'Ring 2': ['Spirit (Ventor’s Gamble)', 'Resistances'],
      'Amulet': ['Solar Amulet, for Spirit', '+ Level of Spell Skills', 'Spirit'], 'Body armour': ['Spirit', 'Energy shield', 'Resistances'], 'Helmet, gloves': ['Energy shield', 'Resistances', 'Intelligence'], 'Boots': ['Movement speed', 'Energy shield'],
      'Jewels': ['Spell damage', 'Energy shield', 'Cast speed'], 'Runes': ['Staff: one Iron Rune, one Desert Rune to ignite', 'Armour: resistances'],
    } },
  },
  uniques: [
    ['Call of the Brotherhood', 'Topaz Ring', 32, 'From level 75', 'Core', 'Nothing else turns your lightning into cold'],
    ['Earthbound', 'Voltaic Staff', 1, 'Leveling', 'Optional', 'A staff with + spell levels'],
    ['Wanderlust', 'Wrapped Sandals', 11, 'Leveling', 'Optional', 'Boots with movement speed'],
    ['Birthright Buckle', 'Wide Belt', 14, 'Leveling', 'Optional', 'A belt with life'],
    ['Glowswarm', 'Lazuli Ring', 1, 'Leveling', 'Optional', 'A ring with mana'],
    ['Yoke of Suffering', 'Bloodstone Amulet', 18, 'Mapping', 'Optional', 'An amulet with spell levels and Spirit'],
    ["Ventor's Gamble", 'Gold Ring', 64, 'Mapping', 'Optional', 'A rare ring'],
  ],
  targets: ['Fire, cold and lightning resistance to 75%', 'Energy shield on every armour piece', 'About 4,000 energy shield before you take Chaos Inoculation at level 98', 'Intelligence for high gems: level 19 wants 147, level 20 wants 157'],
  why: [
    { text: 'No unique needed before level 75, and that one costs about 1 Chaos Orb.', source: KAMI },
    { text: 'Levels smoothly on your own.', source: SPARK },
    { text: 'All five league-start tier lists rate it B: sound, not top.', source: ['https://metaroad.gg/poe2/meta/poe2-1-0-league-starter-tier-list', 'Tier lists compared, 26 Dec'] },
    { text: 'Against it: medium difficulty, with two weapon sets and a long boss combo.', source: CREATOR },
    { text: 'Also against it: your damage depends on your staff while levelling, and Comet comes last.', source: SPARK },
  ],
  sources: [
    SPARK,
    CREATOR,
    STEPS,
    [PLANNER, 'Leveling planner by anime princess, 26 Dec'],
    ['https://exilesbase.com/poe2/build/spark-comet-stormweaver-endgame-n9bW7KhQ7d', 'Endgame planner by anime princess'],
    KAMI,
    ['https://mobalytics.gg/poe-2/profile/animeprincess/guides/1-0-caster-staff-crafting-guide', 'Staff crafting, 17 Dec'],
    ['https://conquestcapped.com/guides/path-of-exile-2/anoint/', 'Anoint guide, 17 Dec'],
    ['https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/blob/cce19dd/src/Data/Gems.lua', 'Gem data: Path of Building, patch 1.0.1'],
  ],
  milestones: {
    act1: ['King in the Mists: Mana Remnants', 'Lv 14: Orb of Storms and Ember Fusillade'],
    act2: ['Ascend: Constant Gale', 'Lv 25: a Chiming Staff in set II'],
    act3: ["Ascend: Storm's Recollection", 'Ignagduk: Arctic Armour'],
    act4: ['Fourth socket on Orb of Storms'],
    act5: ['Lv 41: Firestorm'],
    act6: ['3rd Ascendancy: Strike Twice (lv 60+)', 'Siphon Elements'],
    maps: ['Lv 75: change the tree, wear Call of the Brotherhood, Spark again', '4th Ascendancy: Shaper of Storms', '160 Spirit: add Comet'],
  },
  respecNote: { level: 75, text: 'A change of 15 refunds, for about 38,000 gold. Wear Call of the Brotherhood first.' },
  stageNotes: {
    fusillade: { text: OWN, source: STEPS },
    storm: { text: OWN, source: STEPS },
    spark: { text: OWN, source: CREATOR },
    comet: { text: 'Level 90 is our own estimate. Switch as soon as you have the 4th Ascendancy and 160 Spirit.', source: CREATOR },
  },
  fightNote: 'Fight from range. Your orbs keep hitting while you dodge.',
  noDps: true,
  weaponNote: 'Take the staff with more + to spell skill levels, then more spell damage, then cast speed.',
  attributes: {
    title: 'Can I equip this staff?', note: 'Staves need only Intelligence.',
    multiplier: 1, reductions: [],
    bases: [['Ashen, Gelid, Voltaic (1)', 0, 0, 0], ['Druidic Staff (11)', 0, 0, 23], ['Pyrophyte Staff (16)', 0, 0, 31], ['Chiming Staff (25)', 0, 0, 46], ['Rending Staff (33)', 0, 0, 60], ['Reaping Staff (38)', 0, 0, 68], ['Icicle Staff (45)', 0, 0, 80], ['Roaring Staff (49)', 0, 0, 87], ['Paralysing Staff (54)', 0, 0, 96], ['Sanctified Staff (58)', 0, 0, 102], ['Dark Staff (61)', 0, 0, 108], ['Ravenous Staff (65)', 0, 0, 114]],
  },
};
