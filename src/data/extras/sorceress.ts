// Sorceress: what to do with spares, orbs, gems and quest rewards. Our own call for this build, from its gems and gear, unless a guide is named.
import type { BuildExtras, Source } from '../../lib/types.ts';
import { ANOINT, NPCS, OLROTH, PICK_OLROTH, POB, SKILLS, anoint, goldRows, orb, skill, spirit, stones } from './shared.ts';

const GUIDE: Source = ['https://conquestcapped.com/guides/path-of-exile-2/spark-comet-stormweaver-build/', 'Spark Comet guide, 13 Dec'];
const STEPS: Source = ['https://ninthskygames.com/en/poe2/guides/spark-comet-stormweaver', 'Spark Comet, 22 Dec'];
const CREATOR: Source = ['https://mobalytics.gg/poe-2/profile/animeprincess/builds/1-0-spark-comet-stormweaver-ultimate-endgame-guide', 'Endgame guide, 24 Dec'];
/** The act guides that name the sellers. */
const SELLERS = (act: number, date: string): Source => [`https://conquestcapped.com/guides/path-of-exile-2/act-${act}/`, `Act ${act} guide, ${date}`];

const STAFF = 'A staff with more + to spell skills.';
const gold = goldRows({ what: 'Gold', text: ['Check Una for a staff with + to spell skills.', 'Buy boots with movement speed.'], source: GUIDE }, STAFF);
const KEEP = { what: 'Call of the Brotherhood, Chiming Staff', act: 'Keep', text: 'In your stash. Your build uses them.', source: GUIDE };
const base = (weapon: string | string[], armour: string) => [{ what: 'Weapon', text: weapon, source: POB }, { what: 'Armour', text: armour, source: POB }];
const PRISM = 'Gemcutter’s Prism', LESSER = 'Lesser Jeweller’s Orb', GREATER = 'Greater Jeweller’s Orb';
const ETCHER: Source = ['https://poe-vault.com/poe2/guides/currency-and-crafting', 'Currency guide'];
// Whetstones only raise the damage of attacks.
const WHETSTONE = orb('Blacksmith’s Whetstone', 'Sell', 'To any vendor. It does nothing for spells.', ETCHER);
const etcher = (act: string, text: string) => orb('Arcanist’s Etcher', act, text, ETCHER);
const BETTER = (seller: string, gamble: string) => [{ what: 'A better weapon', text: [`Look for a staff with + to spell skills at ${seller}.`, `None there? Gamble for one at ${gamble}.`], source: NPCS }];
const ONLY_IF = 'only if it also has more + to spell skills';

export const sorceress: BuildExtras = {
  cuts: {
    act1: [
      'First four Uncut Skill Gems: Spark, Contagion, Flame Wall, Frost Bomb.',
      'Spirit gem from the King in the Mists: Mana Remnants. It needs 21 Intelligence.',
      'Level 5 gem from Leitis: Orb of Storms. Cut it at level 14.',
      'Level 5 gem from The Manor Ramparts: Ember Fusillade. Cut it at level 14.',
      'Uncut Support Gems, in this order: Unleash, Controlled Destruction, Rapid Casting I, Magnified Area I, Prolonged Duration I, two more Rapid Casting I.',
    ],
    act2: [
      'No Ember Fusillade yet? Cut it from Zarka’s level 5 gem.',
      'Level 7 gem from Zarka (The Halani Gates): Elemental Weakness. Cut it at level 22.',
      'Next level 7 gem: Mana Tempest.',
      'Level 1 support gems, in this order: Compressed Duration I, Swift Affliction I, Overabundance I, Expanse, Efficiency I.',
      'Level 2 support gems, in this order: Rising Tempest, Considered Casting, Potent Exposure, Focused Curse, Harmonic Remnants I.',
    ],
    act3: [
      'Spirit gem from Ignagduk: Arctic Armour.',
      'Level 9 gem from Rootdredge: raise Ember Fusillade.',
      'Keep your first level 11 skill gem uncut: Firestorm at level 41.',
      'Level 3 support gems, in this order: Harmonic Remnants II, Compressed Duration II, Remnant Potency, Prolonged Duration II, Mobility, Deliberation.',
    ],
    act4: ['Level 12 gem from the Blind Beast: raise Ember Fusillade.', 'Level 4 support gems, in this order: Overabundance II, two Rapid Casting II, two Efficiency II.', 'Second Rising Tempest, Controlled Destruction and Considered Casting: for Firestorm.'],
    act5: ['Cut Firestorm at level 41.', 'Level 14 gem from Elwynian: raise Ember Fusillade.', 'First level 5 support gem: Heightened Curse, for level 75.'],
    act6: ['Spirit gem: Siphon Elements.', 'Support gems for Siphon Elements: Clarity I and a second Harmonic Remnants II.', 'Keep your highest skill gem uncut: it raises Spark at level 75.', 'Keep a level 3 skill gem for Snap and a level 11 for Comet.'],
    maps: [
      'At level 75 move your supports from Ember Fusillade to Spark.',
      'New support gems for level 75, in this order: Ice Bite II, Fire Mastery, two more Rapid Casting II, Abundant Remnants II, three Cooldown Recovery II, Arcane Surge, Magnified Area II, Prolonged Duration II.',
      'For Comet: Elemental Focus, Spell Cascade.',
    ],
  },
  picks: {
    source: GUIDE,
    of: {
      a2b: ['30% increased Charm Charges gained'],
      a3b: ['25% increased Mana Regeneration Rate'],
      a4d: ['Tawhoa: +5% lightning resistance. Tasalio: +5% cold resistance. Ngamahu: +5% fire resistance', { fire: 5, cold: 5, light: 5 }],
      a4f: ['Kaom’s Lesson: 30% increased Armour, Evasion and Energy Shield'],
      a4g: ['30% increased Mana Recovery from flasks'],
      e9: PICK_OLROTH,
    },
  },
  spare: {
    act1: [skill('Raise Spark. From level 14: Orb of Storms, then Ember Fusillade.'), spirit('Raise Mana Remnants.'), gold.act1],
    act2: [skill('Raise Ember Fusillade, then Orb of Storms.'), spirit('Raise Mana Remnants.'), gold.act2],
    act3: [skill('Raise Ember Fusillade, then Orb of Storms.'), spirit('Cut Arctic Armour once, then raise Mana Remnants.'), gold.act3],
    act4: [skill('Raise Ember Fusillade, Orb of Storms, then Frost Bomb.'), spirit('Raise Mana Remnants.'), gold.act4],
    act5: [skill('Raise Firestorm, then Ember Fusillade.'), spirit('Raise Mana Remnants.'), gold.act5],
    act6: [
      { what: 'Uncut gems', text: ['Keep your highest skill gem for Spark at level 75.', 'Raise Firestorm with the rest.', 'Cut Siphon Elements once, from a spirit gem of level 8 or higher.'], source: SKILLS },
      { what: 'Gold', text: [STAFF, 'Keep 38,000 for the tree change at level 75.'], source: GUIDE },
    ],
    maps: [
      skill(['Raise Spark, then Orb of Storms, Firestorm and Comet.', 'Sell the rest at the Currency Exchange.']),
      spirit(['Cut Convalescence. Keep one of level 14 or higher for Cast on Elemental Ailment.', 'Then raise Mana Remnants. Sell the rest.']),
      { ...gold.maps, text: ['Keep 38,000 until you have changed the tree at level 75.', ...(gold.maps.text as string[])] },
    ],
  },
  remnants: stones({
    act1: { tangle: 'Raise Spark.', consort: 'Use it on your staff.', ramparts: 'Keep it for Ember Fusillade at level 14.', manor: 'Use it on a white staff. Hold it if it gives more spell levels.' },
    act2: { outskirts: 'Raise Mana Remnants.', gates: 'Use it on Spark. You come back to it at level 75.', badlands: 'Use it on Ember Fusillade, then add Rising Tempest.' },
    act3: { waterways: 'Raise Mana Remnants.', jungle: 'Cut Harmonic Remnants II.', crypts: 'Raise Ember Fusillade.', kopec: 'Raise Mana Remnants.', aggorat: 'Keep it for Firestorm at level 41.' },
    act4: { kin: 'Use it on Spark. You come back to it at level 75.', kedge: 'Cut Overabundance II.', ngakanu: 'Use it on Orb of Storms.' },
  }),
  unlocks: {
    act2: [{
      what: 'A Chiming Staff at level 25', source: POB,
      text: ['Have 46 Intelligence. Your passives give 50 from level 22.', 'Check Zarka, or pick up any white one: its modifiers hardly matter.', 'Put it in weapon set II. It brings Sigil of Power.', 'Open the skill panel and set Sigil of Power, Frost Bomb and Elemental Weakness to weapon set II.'],
    }],
    maps: [
      {
        what: 'Cold Spark at level 75', source: CREATOR,
        text: ['Buy Call of the Brotherhood and put it on. All your lightning damage turns into cold.', 'Refund and take the passives in the Tree tab.', 'Put Spark back in, with the supports from the Skills tab.', 'Take Ember Fusillade and Arctic Armour out. Add Convalescence.'],
      },
      {
        what: 'Comet', source: STEPS,
        text: ['Take Shaper of Storms at your 4th Ascendancy first.', 'Get 160 Spirit: 60 of it from your amulet, body armour and ring.', 'Cut Cast on Elemental Ailment from a level 14 or higher Uncut Spirit Gem. It needs 103 Intelligence.', 'Switch Siphon Elements off, and this on.', 'Put Snap in the first socket, then Comet, Elemental Focus and Spell Cascade.'],
      },
      anoint('Conservative Casting', 65, ['Liquid Disgust', 'Liquid Disgust', 'Diluted Liquid Ire'], '44 Exalted Orbs', ANOINT),
      OLROTH,
    ],
  },
  bases: {
    act1: base('Any staff with + to spell skills or spell damage. Ashen, Gelid and Voltaic Staffs need no attributes.', 'Energy shield pieces with life and resistances. Level 11: Hexer’s Robe (21 Int).'),
    act2: base('Level 25: Chiming Staff (46 Int), for set II.', 'Level 16: Bone Raiment (28 Int). Level 26: Chain Tiara (38 Int).'),
    act3: base(`Level 33: Rending Staff (60 Int), ${ONLY_IF}.`, 'Level 33: Votive Raiment (54 Int).'),
    act4: base(`Level 45: Icicle Staff (80 Int), ${ONLY_IF}.`, 'Level 45: Elementalist Robe (72 Int).'),
    act5: base(`Level 54: Paralysing Staff (96 Int), ${ONLY_IF}.`, 'Level 54: Imperial Robe (86 Int).'),
    act6: base(`Level 58: Sanctified Staff (102 Int), ${ONLY_IF}.`, 'Level 59: Adherent’s Raiment (94 Int).'),
    maps: base('Set I: the staff with the most + to spell skills. Set II: a Chiming Staff.', 'Level 65: Vile Robe (121 Int). Level 70: Sorcerous Tiara (99 Int).'),
  },
  missing: {
    act1: BETTER('Una', 'Finn'),
    act2: BETTER('Zarka', 'Risu'),
    act3: BETTER('Servi', 'Alva'),
    act4: [{ what: 'A better weapon', text: ['Look for a staff with + to spell skills at Servitor Marius in Arastas.', 'None there? Buy one with Instant Buyout on the trade site.'], source: NPCS }],
    act5: [{ what: 'A better weapon', text: ['Buy a staff with + to spell skills with Instant Buyout on the trade site.', 'Can’t pay? Gamble for one at Alva in the Ziggurat Encampment, Act 3.'], source: NPCS }],
    maps: [{ what: 'Spirit for Comet', text: ['Keep Siphon Elements until you have 160.', 'Buy a Solar Amulet and a body armour with Spirit.', 'Still short? Buy a Ventor’s Gamble with Spirit.'], source: STEPS }],
  },
  orbs: {
    act1: [orb(LESSER, 'Keep', 'It is for Ember Fusillade in Act 2.', GUIDE), orb(PRISM, 'Use', 'On Spark. You come back to it at level 75.'), WHETSTONE, etcher('Keep', 'For your staff from level 32.')],
    act2: [orb(LESSER, 'Use', 'On Ember Fusillade, for Rising Tempest.', GUIDE), orb(PRISM, 'Use', 'On Spark. You come back to it at level 75.')],
    act3: [orb(LESSER, 'Use', 'On Orb of Storms.', GUIDE), orb(PRISM, 'Use', 'On Spark.'), WHETSTONE, etcher('Use', 'On your staff in set I, up to 20% quality.')],
    act4: [orb(LESSER, 'Use', 'On Elemental Weakness.'), orb(GREATER, 'Use', 'On Orb of Storms.', STEPS), orb(PRISM, 'Use', 'On Spark.')],
    act5: [orb(LESSER, 'Use', 'On Firestorm.'), orb(GREATER, 'Use', 'On Ember Fusillade, then Firestorm.'), orb(PRISM, 'Use', 'On Spark.')],
    maps: [
      orb('Perfect Jeweller’s Orb', 'Use', 'On Spark. Later on Cast on Elemental Ailment. Sell the rest.'),
      orb(GREATER, 'Use', 'On Spark, Firestorm, then Cast on Elemental Ailment. Sell the rest.'),
      orb(LESSER, 'Use', 'On Spark, Mana Tempest, Frost Bomb, then Mana Remnants. Sell the rest.'),
      orb(PRISM, 'Use', 'On Spark, then Orb of Storms and Comet. Sell the rest.'),
      orb('Whetstone, Armourer’s Scrap, Glassblower’s Bauble', 'Use', 'Scraps on armour, Baubles on flasks. Sell the Whetstones.', ETCHER),
      etcher('Use', 'On your staff in set I, up to 20% quality. Sell the rest.'),
    ],
  },
  keep: [KEEP],
  keepMaps: [KEEP, { what: 'Liquid Emotions', act: 'Keep', text: 'The ones for Conservative Casting, listed under Unlock these. Sell every other one.', source: ANOINT }],
  farming: {
    'Act 1': [{ what: 'Weapon', text: 'Check Una for a staff with + to spell skills at every new level.', source: GUIDE }],
    'Act 2': [{ what: 'Weapon', text: 'Check Zarka for a staff with + to spell skills at every new level. Zarka sells the caster weapons.', source: SELLERS(2, '12 Dec') }],
    'Act 3': [{ what: 'Weapon and armour', text: 'Check Servi for a staff at every new level. Armour: the hidden camp in Jungle Ruins.', source: SELLERS(3, 'Dec 2026') }],
    'Act 4': [{ what: 'Weapon and armour', text: 'Check Servitor Marius in Arastas for a staff. Armour: Dannig.', source: SELLERS(4, 'Dec 2026') }],
    'Act 5': [{ what: 'Weapon', text: 'No seller in Act 5 is known to sell staves. Buy one on the trade site.', source: NPCS }],
  },
};
