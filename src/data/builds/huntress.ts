import type { Build, Slot } from '../../lib/types.ts';

// Sources: guides for patch 1.0 and 1.0.1 listed at the end, and Path of Building 2 game data.
// Change what this build recommends only when a source for 1.0 or later supports it, and tell the owner.
const GUIDE = 'https://rankedboost.com/path-of-exile-2/builds/tame-beast-spirit-walker/';
const TAMED: [string, string] = [GUIDE, 'Tame Beast guide, 21 Dec'];
const LEVELING: [string, string] = ['https://www.poe-vault.com/poe2/huntress/spirit-walker/companion-leveling-build', 'Companion leveling by PoE Vault, 12 Dec'];
const BOSS: [string, string] = ['https://poe-vault.com/poe2/huntress/spirit-walker/tamed-boss-beast-build-guide', 'Tamed boss beast by PoE Vault, 26 Dec'];
const LADDER: [string, string] = ['https://raidrelay.com/poe-2-leveling-builds', 'RaidRelay, 24 Dec'];
const KAMI: [string, string] = ['https://kami-labs.fr/en/path-of-exile-2/tier-list-de-poe2-1-0-croisee/', 'Kami Labs, 17 Dec'];
const ZOO: [string, string] = ['https://conquestcapped.com/guides/path-of-exile-2/minion-spirit-walker-build/', 'Minion Spirit Walker guide, 11 Dec'];

// Gems that stay the same over several stages.
const beast: Slot = { s: 'Tame Beast', sup: ['Feeding Frenzy II', 'Rage III', 'Rapid Attacks II', 'Minion Mastery', 'Hulking Minions'], tip: 'After a catch the gem reads “Companion: Zekoa”. Keep Silverfist until your Zekoa has good modifiers.' };
const offering: Slot = { s: 'Pain Offering', sup: ['Danse Macabre', 'Prolonged Duration II', 'Magnified Area II', 'Meat Shield II'] };
const swarm: Slot = { s: 'Ravenous Swarm', sup: [] };
const ORDER = 'The pets’ supports are the guides’ own. The order while you level is our own call.';
const pets: Record<string, [string, string?][]> = {
  'Packs': [['Walk in', 'your pets fight']],
  'Rares': [['Pain Offering', 'on a skeleton']],
  'Bosses': [['Pain Offering', 'on a skeleton'], ['Repeat', 'when the spike dies']],
  'Danger': [['Dodge roll', 'let the pets take the hits']],
};
const marked: Record<string, [string, string?][]> = {
  'Packs': [['Walk in', 'your pets fight']],
  'Rares': [["Sniper's Mark"], ['Pain Offering', 'on a skeleton']],
  'Bosses': [["Sniper's Mark"], ['Pain Offering', 'on a skeleton'], ['Repeat', 'when they end']],
  'Danger': [['Dodge roll', 'let the pets take the hits']],
};
const mapSlots = {
  'Spear (main hand)': ['Tyranny’s Grip, runemastered', 'Until then: the rare spear with the most damage'], 'Sceptre (off hand)': ['+ Level of Minion Skills (3 or more)', 'Spirit'], 'Amulet': ['+ Level of Minion Skills', 'Spirit', 'Dexterity', 'Resistances'],
  'Helmet': ['+ Level of Minion Skills', 'Life', 'Resistances'], 'Body armour': ['Soul Mantle'], 'Gloves, belt, rings ×2': ['Life', 'Resistances', 'Dexterity'], 'Boots': ['Movement speed', 'Life', 'Resistances'],
  'Jewels': ['Minion damage', 'Minion attack speed', 'Energy shield'], 'Runes': ['Sceptre: Primate Idol', 'Spear: Greater Rune of Leadership', 'Helmet: Idol of Ralakesh', 'Armour: Greater Iron Rune'],
};

export const huntress: Build = {
  // id is the saved-progress key and the name in src/data/paths. Never change it.
  id: 'huntress', slug: 'tamed-beast-spirit-walker', classId: 'huntress', ascendancyId: 'spirit-walker', color: '#8fbf6a',
  cls: 'Huntress', ascendancy: 'Spirit Walker', name: 'Tamed Beast', pick: false,
  facts: [['Weapon', 'Crossbow, then a sceptre from 22'], ['Damage', 'Your pets'], ['Main skill', 'A tamed boss beast, from about 40'], ['Difficulty', 'Medium'], ['Core unique', 'None']],
  planner: GUIDE,
  guide: GUIDE,
  stages: [
    { id: 'start', from: 1, to: 21, name: 'Grenades' },
    { id: 'bear', from: 22, to: 37, name: 'Bear and skeletons' },
    { id: 'beast', from: 38, to: 64, name: 'Silverfist' },
    { id: 'maps', from: 65, to: 89, name: 'Zekoa' },
    { id: 'endgame', from: 90, to: 100, name: 'Endgame' },
  ],
  skills: {
    'Explosive Grenade': { t: 1, lv: 1, attr: '', role: 'Main damage to 21', what: 'A bouncing grenade that blows up in fire.' },
    'Permafrost Bolts': { t: 1, lv: 1, attr: '', role: 'Freezes, to 21', what: 'Icy bolts that freeze.' },
    'Flash Grenade': { t: 3, lv: 6, attr: '9 Str, 9 Dex', role: 'For rares, to 21', what: 'A grenade that blinds and stuns.' },
    'War Banner': { t: 4, lv: 10, attr: '13 Str, 13 Dex', role: 'Spirit buff, to 21', what: 'Attacks fill it. Plant it for more attack damage and speed.' },
    'Gas Grenade': { t: 5, lv: 14, attr: '17 Str, 17 Dex', role: 'Poison cloud, to 21', what: 'Leaves a gas cloud that Explosive Grenade blows up.' },
    'Wild Protector': { t: 0, lv: 0, attr: '', role: 'Ascendancy', what: 'A spirit bear that fights in front of you.' },
    'Skeletal Warrior': { t: 0, lv: 0, attr: '', role: 'Front line', what: 'Skeletons that draw enemies. They come with a Rattling Sceptre.' },
    'Skeletal Sniper': { t: 1, lv: 1, attr: '35 Int at gem level 6', role: 'Extra damage, 22 to 37', what: 'Skeleton archers.' },
    'Pain Offering': { t: 5, lv: 14, attr: '28 Int', role: 'Boss buff, from 22', what: 'Spikes a skeleton: your minions near it are faster and hit harder.' },
    'Wolf Pack': { t: 8, lv: 36, attr: '37 Str, 37 Int at gem level 10', role: 'Spirit: second companion', what: 'A pack of wolves.' },
    'Tame Beast': { t: 7, lv: 40, attr: '57 Dex at gem level 9', role: 'Main damage', what: 'Catch a beast. It fights for you and gets back up.' },
    'Ravenous Swarm': { t: 4, lv: 50, attr: '35 Int at gem level 6', role: 'Spirit: extra minions', what: 'Insects that poison and can’t be killed.' },
    "Sniper's Mark": { t: 7, lv: 22, attr: '41 Dex', role: 'Boss mark, from 65', what: 'The next critical hit on a marked enemy does extra damage.' },
    'Ghost Dance': { t: 4, lv: 10, attr: '13 Dex, 13 Int', role: 'Spirit: defence, from 65', what: 'Gives back energy shield when you are hit.' },
    'Wind Dancer': { t: 4, lv: 10, attr: '21 Dex', role: 'Spirit: defence, from 65', what: 'Evasion. It knocks back enemies that hit you.' },
    'Skeletal Cleric': { t: 13, lv: 52, attr: '92 Int', role: 'Healer, from 90', what: 'Heals your minions and raises fallen skeletons.' },
  },
  loadout: {
    start: [
      { s: 'Explosive Grenade', sup: ['Elemental Armament I', 'Short Fuse I'], tip: 'You find Short Fuse I in Act 2.' },
      { s: 'Permafrost Bolts', sup: [] },
      { s: 'Flash Grenade', sup: [] },
      { s: 'Gas Grenade', sup: [] },
      { s: 'War Banner', sup: [], isNew: 'From the King in the Mists' },
    ],
    bear: [
      { s: 'Wild Protector', sup: ['Minion Splash I', 'Lightning Attunement', 'Feeding Frenzy I'], isNew: 'After 1st Ascendancy', tip: 'It costs no Spirit. Its third socket opens at level 36.' },
      { s: 'Skeletal Warrior', sup: ['Meat Shield I'], isNew: 'New', tip: 'Set the count to two in the skill panel.' },
      { s: 'Skeletal Sniper', sup: ['Rapid Attacks I'], isNew: 'New' },
      { s: 'Pain Offering', sup: ['Magnified Area I'], isNew: 'New' },
      { s: 'Wolf Pack', sup: ['Rage I'], isNew: 'New', tip: 'It takes the place of one Skeletal Sniper.' },
    ],
    beast: [
      { s: 'Tame Beast', sup: ['Rage II', 'Rapid Attacks II', 'Feeding Frenzy II', 'Hulking Minions'], isNew: 'Replaces Skeletal Sniper', tip: 'Catch Mighty Silverfist: the steps are on the Loot tab. The gem then reads “Companion: Mighty Silverfist”. Use the level I supports until Act 4.' },
      { s: 'Wild Protector', sup: ['Minion Splash I', 'Feeding Frenzy I', 'Loyalty'] },
      { s: 'Wolf Pack', sup: ['Rage I', 'Rapid Attacks I', 'Feeding Frenzy I'] },
      { s: 'Pain Offering', sup: ['Prolonged Duration II', 'Magnified Area II', 'Danse Macabre'] },
      { s: 'Skeletal Warrior', sup: ['Meat Shield II'] },
      { ...swarm, isNew: 'In Act 5' },
    ],
    maps: [
      beast,
      { s: 'Wild Protector', sup: ['Feeding Frenzy II', 'Rage III', 'Loyalty', 'Minion Splash II'] },
      { s: 'Wolf Pack', sup: ['Feeding Frenzy II', 'Rage III', 'Rapid Attacks II'] },
      offering,
      { s: 'Skeletal Warrior', sup: ['Meat Shield II', 'Maim'] },
      { s: "Sniper's Mark", sup: ['Charged Mark', 'Eternal Mark'], isNew: 'New' },
      { s: 'Ghost Dance', sup: ['Cooldown Recovery II'], isNew: 'New' },
      swarm,
      { s: 'Wind Dancer', sup: [], isNew: 'New' },
    ],
    endgame: [
      beast,
      { s: 'Wild Protector', sup: ['Feeding Frenzy II', 'Rage III', 'Loyalty', 'Minion Splash II', 'Hulking Minions'] },
      { s: 'Wolf Pack', sup: ['Feeding Frenzy II', 'Rage III', 'Rapid Attacks II', 'Hulking Minions'] },
      offering,
      { s: 'Skeletal Cleric', sup: ['Meat Shield II', 'Rapid Casting II', 'Last Gasp'], isNew: 'New' },
      { s: 'Skeletal Warrior', sup: ['Meat Shield II', 'Maim', 'Last Gasp'] },
      { s: "Sniper's Mark", sup: ['Charged Mark', 'Eternal Mark', 'Mark for Death II'] },
      { s: 'Ghost Dance', sup: ['Cooldown Recovery II'] },
      swarm,
      { s: 'Wind Dancer', sup: [] },
    ],
  },
  spirit: {
    start: 'War Banner (30), once the King in the Mists is dead.',
    bear: 'Two Skeletal Warriors, then Skeletal Snipers with the rest. At 36, Wolf Pack takes the place of one Sniper.',
    beast: 'Your companion first, then Wolf Pack and two Skeletal Warriors. Ravenous Swarm with what is left.',
    maps: 'With Soul Mantle you have 275: that runs everything except Wind Dancer. It needs about 30 more from your amulet.',
    endgame: 'Switch on in this order: companion, Wolf Pack, two Warriors, one Cleric, Ghost Dance, Ravenous Swarm, Wind Dancer. All of it takes about 335.',
  },
  asc: [
    ['1st', 'Trial of the Sekhemas, Act 2', 'Wild Protector', 'A bear that costs no Spirit and leaves room for other companions.'],
    ['2nd', 'Trial of Chaos, Act 3', 'The Natural Order', 'Lets you catch boss beasts.'],
    ['3rd', 'Level 60+ trial', "The Mórrigan's Balance", 'Your pets gain 60% of the damage of your main-hand weapon.'],
    ['4th', 'Level 75+ trial', 'The 10 Spirit and movement speed passives', 'Skip Idolatry: it costs you resistances.'],
  ],
  mastery: 'No weapon swapping. Spend weapon set points on the same passives in both sets.',
  anoint: 'Amulet anoint: Warlord Leader, from level 65.',
  rot: {
    start: {
      'Packs': [['Permafrost Bolts'], ['Explosive Grenade']],
      'Rares': [['Flash Grenade'], ['Explosive Grenade']],
      'Bosses': [['War Banner', 'when full'], ['Gas Grenade'], ['Explosive Grenade', 'into the cloud'], ['Permafrost Bolts'], ['Repeat']],
      'Danger': [['Dodge roll']],
    },
    bear: pets, beast: pets, maps: marked, endgame: marked,
  },
  rotNotes: {
    start: { text: 'Explosive Grenade sets off the gas cloud: the whole cloud burns.', source: ['https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/blob/cce19dd/src/Data/Gems.lua', 'Path of Building data'] },
    beast: { text: 'Keep two Skeletal Warriors alive: Pain Offering spikes one of them.', source: TAMED },
  },
  gear: {
    start: { note: 'Change your crossbow often: it matters most.', slots: {
      'Crossbow': ['Highest damage', 'Added flat damage', 'Attack speed'], 'Gloves, rings ×2': ['Added flat damage', 'Life', 'Resistances'], 'Boots': ['Movement speed'], 'Helmet, body armour': ['Evasion', 'Life', 'Resistances'],
      'Amulet, belt': ['Life', 'Resistances', 'Dexterity'], 'Charm': ['Sapphire, for Count Geonor'],
    } },
    bear: { note: 'Your pets do the damage: minion levels come first.', slots: {
      'Sceptre': ['Rattling Sceptre', '+ Level of Minion Skills', 'Allies deal more damage', 'Spirit'], 'Buckler': ['Life', 'Resistances'], 'Helmet': ['+ Level of Minion Skills', 'Life', 'Resistances'], 'Body armour': ['Enfolding Dawn to 35, then Soul Mantle', 'Spirit', 'Life'],
      'Amulet': ['+ Level of Minion Skills', 'Spirit', 'Resistances'], 'Boots': ['Movement speed'], 'Gloves, belt, rings ×2': ['Life', 'Resistances', 'Dexterity'], 'Charm': ['Topaz, for Jamanra'],
    } },
    beast: { note: 'Minion levels first, then Spirit.', slots: {
      'Sceptre': ['+ Level of Minion Skills', 'Allies deal more damage', 'Spirit'], 'Buckler': ['Life', 'Resistances'], 'Helmet': ['+ Level of Minion Skills', 'Life', 'Resistances'], 'Body armour': ['Soul Mantle'],
      'Amulet': ['+ Level of Minion Skills', 'Spirit', 'Resistances'], 'Boots': ['Movement speed'], 'Gloves, belt, rings ×2': ['Life', 'Resistances', 'Dexterity'],
    } },
    maps: { note: 'The spear goes in your main hand and the sceptre in your off hand.', slots: mapSlots },
    endgame: { note: 'More minion levels, then Dexterity for a higher companion gem.', slots: mapSlots },
  },
  uniques: [
    ['Enfolding Dawn', 'Pilgrim Vestments', 1, 'From 22 to 35', 'Strong', 'A body armour with Spirit'],
    ['Soul Mantle', 'Sacrificial Mantle', 36, 'From 36 on', 'Strong', 'A body armour with Spirit'],
    ["Tyranny's Grip", 'Ironhead Spear', 5, 'From 65, runemastered (needs level 55)', 'Strong', 'A rare spear with high damage'],
    ['Surefooted Sigil', 'Jade Amulet', 8, 'Leveling', 'Optional', 'A rare amulet'],
    ['Goldrim', 'Felt Cap', 10, 'Leveling', 'Optional', 'A rare helmet'],
    ['Wanderlust', 'Wrapped Sandals', 11, 'Leveling', 'Optional', 'Boots with movement speed'],
    ['Foxshade', 'Quilted Vest', 1, 'Leveling', 'Optional', 'Any Evasion body armour'],
    ['Heart of the Well', 'Diamond', 65, 'Buy it last', 'Optional', 'A rare Sapphire'],
  ],
  targets: ['Fire, cold and lightning resistance to 75%', 'Boots with movement speed, always', 'Dexterity from gear for a high companion gem: about 12 for level 17, 32 for level 19, 41 for level 20'],
  why: [
    { text: 'Maxroll rates a Spirit Walker minion army S, its top tier.', source: KAMI },
    { text: '70% of the level 90+ players with a Zekoa reached 95, against 63% of everyone. That shows it survives, not how strong it is.', source: LADDER },
    { text: 'Your pets do the fighting, and you can start with no bought gear.', source: LEVELING },
    { text: 'Against it: the tamed boss needs your second Ascendancy and a trip back to the Jungle Ruins.', source: LADDER },
    { text: 'Also against it: version 1.0 lowered Silverfist’s critical hit chance from 25% to 15%.', source: ZOO },
  ],
  sources: [
    TAMED,
    BOSS,
    LEVELING,
    ZOO,
    ['https://www.pacestat.com/poe2/builds/monkey-zoo-spirit-walker-huntress', 'Tamed-ape Spirit Walker by PaceStat, 22 Dec'],
    LADDER,
    ['https://conquestcapped.com/guides/path-of-exile-2/anoint/', 'Anoint guide, 17 Dec'],
    ['https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/blob/cce19dd/src/Data/Gems.lua', 'Gem data: Path of Building, patch 1.0.1'],
  ],
  milestones: {
    act1: ['Lv 3: a crossbow and Explosive Grenade', 'Lv 14: Gas Grenade'],
    act2: ['Ascend: Wild Protector', 'Lv 22: sceptre, buckler, bear, change the tree'],
    act3: ['Lv 36: Wolf Pack', 'Ascend: The Natural Order', 'Then catch Mighty Silverfist'],
    act4: ['Level 4 supports on your companion'],
    act5: ['+40 Spirit: Ravenous Swarm'],
    act6: ["3rd Ascendancy: The Mórrigan's Balance (lv 60+)"],
    maps: ["Lv 65: Tyranny's Grip and Sniper's Mark", 'Catch Zekoa', 'Lv 75+: 4th Ascendancy'],
  },
  respecNote: { level: 22, text: 'A change of 12 refunds, for about 3,700 gold. Finish the first trial before it: your bear comes from there.' },
  stageNotes: {
    start: { text: 'These passives and supports are our own pick. No guide lists them for grenades on a Huntress.', source: LEVELING },
    bear: { text: ORDER, source: TAMED },
    beast: { text: ORDER, source: TAMED },
  },
  fightNote: 'From 22 your pets do the damage. Stay behind them, and cast Pain Offering again when the spike breaks.',
  noDps: true,
  weaponNote: 'Up to 21: the crossbow with the highest damage. From 22: the sceptre with more + to minion skill levels, then more Spirit.',
  attributes: {
    title: 'Can I equip this buckler?', note: 'Bucklers need only Dexterity. A Rattling Sceptre needs nothing.',
    multiplier: 1, reductions: [],
    bases: [['Ridged Buckler (22)', 0, 33, 0], ['Spiked Buckler (26)', 0, 38, 0], ['Ringed Buckler (33)', 0, 48, 0], ['Edged Buckler (39)', 0, 56, 0], ['Laminate Buckler (45)', 0, 64, 0], ['Ornate Buckler (54)', 0, 77, 0], ['Aegis Buckler (61)', 0, 86, 0], ["Tyranny's Grip, runemastered (55)", 31, 76, 0]],
  },
};
