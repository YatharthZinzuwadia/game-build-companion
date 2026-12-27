// Huntress: what to do with spares, orbs, gems and quest rewards. Our own call for this build, from its gems and gear, unless a guide is named.
import type { BuildExtras, Source } from '../../lib/types.ts';
import { LEVELING, NPCS, OLROTH, PICK_OLROTH, POB, SKILLS, anoint, goldRows, orb, skill, spirit, stones } from './shared.ts';

const GUIDE: Source = ['https://rankedboost.com/path-of-exile-2/builds/tame-beast-spirit-walker/', 'Tame Beast guide, 21 Dec'];
const BOSS: Source = ['https://poe-vault.com/poe2/huntress/spirit-walker/tamed-boss-beast-build-guide', 'Tamed boss beast, 26 Dec'];
const ZOO: Source = ['https://conquestcapped.com/guides/path-of-exile-2/minion-spirit-walker-build/', 'Minion Spirit Walker guide, 11 Dec'];
/** The act guides that name the sellers. */
const SELLERS = (act: number, date: string): Source => [`https://conquestcapped.com/guides/path-of-exile-2/act-${act}/`, `Act ${act} guide, ${date}`];

const SCEPTRE = 'A sceptre with more + to minion skills.';
const gold = goldRows({ what: 'Gold', text: ['A crossbow with more damage at levels 5 and 10, from Renly.', 'Boots with movement speed.'], source: LEVELING }, SCEPTRE);
const KEEP = { what: 'Enfolding Dawn, Soul Mantle, Tyranny’s Grip', act: 'Keep', text: 'In your stash. Your build uses them.', source: GUIDE };
const weapon = (text: string | string[]) => [{ what: 'Weapon', text, source: POB }];
const buckler = (text: string) => [{ what: 'Buckler', text, source: POB }];
const PRISM = 'Gemcutter’s Prism', LESSER = 'Lesser Jeweller’s Orb', GREATER = 'Greater Jeweller’s Orb';
const LATER = 'It is for your tamed beast.';
const FIND = 'Look for a sceptre with + to minion skills at';

export const huntress: BuildExtras = {
  cuts: {
    act1: [
      'First Uncut Skill Gem: Explosive Grenade. Buy a crossbow from Renly for it.',
      'Second one: Permafrost Bolts.',
      'Level 3 gem from The Grim Tangle: Flash Grenade. Cut it at level 6.',
      'Level 5 gem from Leitis: Gas Grenade. Cut it at level 14.',
      'Spirit gem from the King in the Mists: War Banner.',
      'First Uncut Support Gem: Elemental Armament I.',
      'Next ones, for your pets at 22: Meat Shield I, Lightning Attunement, Magnified Area I, two Rapid Attacks I, two Rage I.',
    ],
    act2: [
      'Level 5 gem from Rathbreaker: Pain Offering. Use it at level 22.',
      'Level 6 gem from the Bell Chest: Skeletal Sniper. Use it at level 22.',
      'Level 7 gem from Zarka (The Halani Gates): raise Pain Offering.',
      'Spirit gem from the Golden Tomb: keep it uncut for Ravenous Swarm in Act 5.',
      'Level 2 support gems, in this order: Short Fuse I, Minion Splash I, Loyalty, Danse Macabre, Maim.',
    ],
    act3: [
      'Level 9 gem from Rootdredge: Tame Beast. Use it after your 2nd Ascendancy.',
      'Spirit gem from Ignagduk: keep it uncut for Ghost Dance at level 65.',
      'Level 3 support gems, in this order: Feeding Frenzy I, Meat Shield II, Prolonged Duration II, Magnified Area II, two more Feeding Frenzy I.',
    ],
    act4: [
      'Keep the level 13 gem from Omniphobia: it raises your companion at level 60.',
      'Level 4 support gems for your companion, in this order: Rage II, Rapid Attacks II, Feeding Frenzy II, Hulking Minions.',
      'For later: Cooldown Recovery II, Mark for Death II, Rapid Casting II, two more Hulking Minions.',
    ],
    act5: [
      'Spirit from the Gemcrust Skull: switch on Ravenous Swarm.',
      'Level 14 gem from Elwynian: raise your companion once you have 103 Dexterity.',
      'Level 5 support gems, in this order: three Rage III, Minion Mastery, Minion Splash II, Charged Mark.',
    ],
    act6: ['Keep a level 7 or higher skill gem for Sniper’s Mark, and a level 13 one for Skeletal Cleric.', 'Keep supports for level 65: two more Feeding Frenzy II, a second Rapid Attacks II, Eternal Mark.'],
    maps: ['Spirit gems: Ghost Dance and Wind Dancer.', 'Cut Sniper’s Mark at 65 and Skeletal Cleric at 90.', 'Two Last Gasp and two more Meat Shield II, for your Warriors and your Cleric.'],
  },
  picks: {
    source: ZOO,
    of: {
      a2b: ['30% increased Charm Charges gained'],
      a3b: ['25% increased Mana Regeneration Rate'],
      a4d: ['Tawhoa: +5% lightning resistance. Tasalio: +5% cold resistance. Ngamahu: +5% fire resistance', { fire: 5, cold: 5, light: 5 }],
      a4f: ['Kaom’s Lesson: 30% increased Armour, Evasion and Energy Shield'],
      a4g: ['30% increased Life recovery from flasks'],
      e9: PICK_OLROTH,
    },
  },
  spare: {
    act1: [skill('Raise Explosive Grenade, then Gas Grenade.'), spirit('Raise War Banner.'), gold.act1],
    act2: [skill('Raise Explosive Grenade. From level 22, raise Pain Offering.'), spirit('Raise War Banner. Keep the one from the Golden Tomb.'), { ...gold.act2, text: ['Keep 4,000 for the tree change at level 22.', ...(gold.act2.text as string[])] }],
    act3: [skill('Raise Pain Offering as far as your Intelligence allows.'), spirit('Cut Wolf Pack at level 36, then raise it.'), gold.act3],
    act4: [skill('Raise your companion as far as your Dexterity allows, then Pain Offering.'), spirit('Raise Wolf Pack.'), gold.act4],
    act5: [skill('Raise your companion, then Pain Offering.'), spirit('Raise Wolf Pack.'), gold.act5],
    act6: [
      { what: 'Uncut gems', text: ['Raise your companion. Keep one level 13 skill gem for Skeletal Cleric.', 'Keep one spirit gem for Wind Dancer.'], source: SKILLS },
      { what: 'Gold', text: SCEPTRE, source: LEVELING },
    ],
    maps: [
      skill(['Keep your best one to catch Zekoa.', 'Then raise your companion as far as your Dexterity allows, then Pain Offering.', 'Sell the rest at the Currency Exchange.']),
      spirit(['Cut Ghost Dance and Wind Dancer. Raise Wolf Pack.', 'Sell the rest.']),
      gold.maps,
    ],
  },
  remnants: stones({
    act1: { tangle: 'Cut Flash Grenade at level 6.', consort: 'Use it on your crossbow.', ramparts: 'Raise Explosive Grenade.', manor: 'Use it on a white Rattling Sceptre. Hold it from level 22.' },
    act2: { outskirts: 'Raise War Banner.', gates: 'Keep it for your tamed beast.', badlands: 'Keep it for your tamed beast.' },
    act3: { waterways: 'Cut Wolf Pack at level 36.', jungle: 'Cut the next support on your list.', crypts: 'Raise Pain Offering at level 52.', kopec: 'Raise Wolf Pack at level 41.', aggorat: 'Keep it. Raise your companion at level 52.' },
    act4: { kin: 'Use it on your companion.', kedge: 'Cut the next support on your list.', ngakanu: 'Use it on your companion.' },
  }),
  unlocks: {
    act2: [{
      what: 'From grenades to pets at level 22', source: GUIDE,
      text: ['Finish the first trial and take Wild Protector.', 'Refund the passives the Tree tab names: 12 points, about 3,700 gold.', 'Put on a Rattling Sceptre and a buckler. It brings Skeletal Warriors.', 'Put in Pain Offering and Skeletal Sniper. Take the grenades, Permafrost Bolts and War Banner out.'],
    }],
    act3: [{
      what: 'Your first boss beast: Mighty Silverfist', source: GUIDE,
      text: ['Take The Natural Order at your 2nd Ascendancy.', 'At about level 40 take a NEW copy of the Jungle Ruins: hold Ctrl and click it.', 'Find him in the ring of stone ruins and cast Tame Beast on him.', 'Kill him while the wisps are on him.', 'Your gem now reads “Companion: Mighty Silverfist”.', 'Not there? We found no source that he comes back. Catch a yellow beast near the Troubled Camp checkpoint in the Infested Barrens instead.'],
    }],
    maps: [
      {
        what: 'Your final beast: Zekoa, the Headcrusher', source: BOSS,
        text: ['Cut a new Tame Beast gem, as high as your Dexterity allows.', 'Find Zekoa in a Riverside or Rupture map.', 'Cast Tame Beast and kill it while the wisps are on it. It keeps up to four of its modifiers.', 'You want Hasted, Enraged, extra critical hits or extra damage.', 'Bad modifiers? Disenchant the companion gem at a town vendor: you get an empty Tame Beast back.'],
      },
      anoint('Warlord Leader', 65, ['Concentrated Liquid Fear', 'Concentrated Liquid Fear', 'Liquid Paranoia'], '1.1 Divine Orbs', GUIDE),
      OLROTH,
    ],
  },
  bases: {
    act1: weapon(['Level 1: Makeshift Crossbow.', 'Level 5: Tense Crossbow (9 Str, 9 Dex).', 'Level 10: Sturdy Crossbow (13 Str, 13 Dex).']),
    act2: [...weapon(['Level 16: Varnished Crossbow (19 Str, 19 Dex).', 'Level 22: Rattling Sceptre. It needs no attributes.']), ...buckler('Level 22: Ridged Buckler (33 Dex).')],
    act3: [...weapon('Rattling Sceptre. Only change for one with more + to minion skills.'), ...buckler('Level 33: Ringed Buckler (48 Dex).')],
    act4: [...weapon('Rattling Sceptre. Only change for one with more + to minion skills.'), ...buckler('Level 45: Laminate Buckler (64 Dex).')],
    act5: [...weapon('Rattling Sceptre with +3 to minion skills, from level 55.'), ...buckler('Level 54: Ornate Buckler (77 Dex). Wear 2 Dexterity for it until level 60.')],
    act6: [...weapon('Rattling Sceptre with +3 to minion skills.'), ...buckler('Level 61: Aegis Buckler (86 Dex).')],
    maps: [
      ...weapon(['Main hand: Tyranny’s Grip, runemastered (31 Str, 76 Dex).', 'Off hand: Rattling Sceptre with +3 or more to minion skills.']),
      { what: 'Armour', text: 'Body: Soul Mantle (33 Str, 33 Int). Other pieces: evasion, with life and resistances.', source: POB },
    ],
  },
  missing: {
    act1: [{ what: 'A better weapon', text: ['Buy a crossbow from Renly.', 'None there? Gamble for one at Finn.'], source: NPCS }],
    act2: [{ what: 'A better weapon', text: ['To level 21: a crossbow from Shambrin.', 'From 22: a Rattling Sceptre from Zarka.', 'None there? Gamble for it at Risu.'], source: NPCS }],
    act3: [{ what: 'A better weapon', text: [`${FIND} Servi.`, 'None there? Gamble for one at Alva.'], source: NPCS }],
    act4: [{ what: 'A better weapon', text: [`${FIND} Servitor Marius in Arastas.`, 'None there? Buy one with Instant Buyout on the trade site.'], source: NPCS }],
    act5: [{ what: 'A better weapon', text: ['Buy a sceptre with + to minion skills with Instant Buyout on the trade site.', 'Can’t pay? Gamble for one at Alva in the Ziggurat Encampment, Act 3.'], source: NPCS }],
    maps: [{ what: 'Tyranny’s Grip', text: ['Buy a runemastered one with Instant Buyout on the trade site.', 'Until then hold the rare spear with the most damage.'], source: GUIDE }],
  },
  orbs: {
    act1: [orb(LESSER, 'Keep', LATER), orb(PRISM, 'Keep', LATER)],
    act2: [orb(LESSER, 'Keep', LATER), orb(PRISM, 'Keep', LATER)],
    act3: [orb(LESSER, 'Use', 'On your companion, then Wolf Pack.'), orb(PRISM, 'Use', 'On your companion.')],
    act4: [orb(LESSER, 'Use', 'On Wolf Pack, then Pain Offering.'), orb(GREATER, 'Use', 'On your companion.'), orb(PRISM, 'Use', 'On your companion.')],
    act5: [orb(LESSER, 'Use', 'On Pain Offering.'), orb(GREATER, 'Use', 'On your companion, then Pain Offering.'), orb(PRISM, 'Use', 'On your companion.')],
    maps: [
      orb('Perfect Jeweller’s Orb', 'Use', 'On your companion. Sell the rest.', GUIDE),
      orb(GREATER, 'Use', 'On your companion, Pain Offering, then Wolf Pack. Sell the rest.', GUIDE),
      orb(LESSER, 'Use', 'On your companion, Wolf Pack, Pain Offering, then Sniper’s Mark. Sell the rest.', GUIDE),
      orb(PRISM, 'Use', 'On your companion. Sell the rest.', GUIDE),
    ],
  },
  keep: [KEEP],
  keepMaps: [KEEP, { what: 'Liquid Emotions', act: 'Keep', text: 'The ones for Warlord Leader, listed under Unlock these. Sell every other one.', source: GUIDE }],
  farming: {
    'Act 1': [{ what: 'Weapon', text: 'Check Renly for a crossbow at levels 5 and 10.', source: ZOO }],
    'Act 2': [{ what: 'Weapon', text: 'To level 21 check Shambrin for a crossbow. From 22 check Zarka for a sceptre with + to minion skills.', source: SELLERS(2, '12 Dec') }],
    'Act 3': [{ what: 'Weapon and armour', text: 'Check Servi for a sceptre at every new level. Armour: the hidden camp in Jungle Ruins.', source: SELLERS(3, 'Dec 2026') }],
    'Act 4': [{ what: 'Weapon and armour', text: 'Check Servitor Marius in Arastas for a sceptre. Armour: Dannig.', source: SELLERS(4, 'Dec 2026') }],
    'Act 5': [{ what: 'Weapon', text: 'No seller in Act 5 is known to sell sceptres. Buy one on the trade site.', source: NPCS }],
  },
};
