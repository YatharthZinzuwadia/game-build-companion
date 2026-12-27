// Witch: what to do with spares, orbs, gems and quest rewards. Our own call for this build, from its gems and gear, unless a guide is named.
import type { BuildExtras, Source } from '../../lib/types.ts';
import { NPCS, OLROTH, PICK_OLROTH, POB, SKILLS, anoint, goldRows, orb, skill, spirit, stones } from './shared.ts';

const GUIDE: Source = ['https://conquestcapped.com/guides/path-of-exile-2/minion-infernalist-build/', 'Minion Infernalist guide, 16 Dec'];
const LEVELING: Source = ['https://ninthskygames.com/en/poe2/guides/infernalist-minion-leveling', 'Minion leveling, 20 Dec'];
const SPECTRES: Source = ['https://www.poe-vault.com/poe2/witch/infernalist/spectre-build-guide', 'Spectre guide, 13 Dec'];
const BIND: Source = ['https://allthings.how/?p=418120', 'How to bind a spectre, 22 Dec'];
/** The act guides that name the sellers. */
const SELLERS = (act: number, date: string): Source => [`https://conquestcapped.com/guides/path-of-exile-2/act-${act}/`, `Act ${act} guide, ${date}`];

const gold = goldRows({ what: 'Gold', text: ['Check Una for a sceptre with + to minion skills.', 'Buy boots with movement speed.'], source: LEVELING }, 'A sceptre with more + to minion skills.');
const KEEP = { what: 'Bones of Ullr, Prism Guardian, Prism of Belief', act: 'Keep', text: 'In your stash. Your build uses them.', source: GUIDE };
const weapon = (text: string | string[]) => [{ what: 'Weapon', text, source: POB }];
const PRISM = 'Gemcutter’s Prism', LESSER = 'Lesser Jeweller’s Orb', GREATER = 'Greater Jeweller’s Orb';
const FOR_LATER = 'It is for your Plague Harvester at level 65.';
const BETTER = (who: string) => [{ what: 'A better weapon', text: ['Look for a sceptre with + to minion skills at the town’s caster weapon seller.', `None there? ${who}`], source: NPCS }];

export const witch: BuildExtras = {
  cuts: {
    act1: [
      'First three Uncut Skill Gems: Contagion, Skeletal Sniper, Unearth.',
      'First Uncut Skill Gem of level 3 or higher: Essence Drain. Cut it at level 6.',
      'Spirit gem from the King in the Mists: Ravenous Swarm. It needs 21 Intelligence.',
      'Level 5 gem from Leitis: Pain Offering. Cut it at level 14.',
      'Any spare Uncut Skill Gem: Flame Wall. You use it from level 16.',
      'Uncut Support Gems, in this order: Brutality I, Unleash, Sacrificial Lamb I, Magnified Area I, Swift Affliction I, Minion Pact I, Last Gasp.',
    ],
    act2: [
      'Level 5 gem from Zarka (Vastiri Outskirts): Bonestorm, for your Demon Magus.',
      'Level 7 gem from Zarka (The Halani Gates): keep it uncut. It is for your Vaal Guard in Act 3.',
      'Spirit gem from The Lost City: Raging Spirits.',
      'Level 1 support gems, in this order: Armour Demolisher I, Overabundance I, Fire Attunement, Elemental Army.',
      'Level 2 support gems, in this order: Loyalty, Brutality II for Ravenous Swarm.',
    ],
    act3: [
      'In Utzaal, use Bind Spectre on a Vaal Guard. The steps are under Unlock these.',
      'Next level 7 or higher skill gem: Profane Ritual, for your Demon Magus at level 42.',
      'Level 9 gem from Rootdredge: raise Unearth.',
      'Spirit gem from Ignagduk: raise Ravenous Swarm.',
      'Level 2 support gems, in this order: Multishot II and Brutality II for your Vaal Guards, then Brutality II for Unearth.',
      'Level 3 support gems, in this order: two Feeding Frenzy I, Armour Demolisher II, Meat Shield II.',
    ],
    act4: ['Level 12 gem from the Blind Beast: raise your Vaal Guard gem.', 'Level 4 support gems, in this order: two Feeding Frenzy II, Overabundance II, Heavy Swing.', 'Next level 1 support gem: Meat Shield I, for your Skeletal Warriors.'],
    act5: ['Spirit from the Gemcrust Skull: bind more Vaal Guards.', 'Level 14 gem from Elwynian: raise your Vaal Guard gem.', 'Level 5 support gems, in this order: Heft for your Vaal Guards, Minion Mastery for Unearth, two Rage III for level 65.'],
    act6: ['Keep your highest skill gem uncut: it becomes your Plague Harvester at level 65.', 'Keep a level 3 skill gem for Living Bomb, a level 9 for Lightning Warp and two of level 11 for Ball Lightning and Skeletal Storm Mage.', 'Spirit gems: raise Ravenous Swarm. Keep one for Convalescence.'],
    maps: ['Support gems for level 65, in this order: Impale, Muster, two Elemental Penetration, Feeding Frenzy II, Rapid Casting II.', 'Support gems for your hound at the 4th Ascendancy: Hulking Minions, Ignite III.'],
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
    act1: [skill('Raise Skeletal Sniper, then Unearth. A higher Sniper gem also lowers what each one costs.'), spirit('Raise Ravenous Swarm. Don’t cut a second spirit skill: you need the Spirit for skeletons.'), gold.act1],
    act2: [skill('Raise Skeletal Sniper, then Unearth.'), spirit('Cut Raging Spirits once, then raise Ravenous Swarm.'), gold.act2],
    act3: [skill('Raise your Vaal Guard gem, then Unearth. Before Utzaal: Skeletal Sniper.'), spirit('Raise Ravenous Swarm.'), gold.act3],
    act4: [skill('Raise your Vaal Guard gem, then Pain Offering.'), spirit('Raise Ravenous Swarm.'), gold.act4],
    act5: [skill('Raise your Vaal Guard gem.'), spirit('Raise Ravenous Swarm.'), gold.act5],
    act6: [
      { what: 'Uncut gems', text: ['Keep your highest skill gem for the Plague Harvester at level 65.', 'Raise your Vaal Guard gem with the rest.', 'Raise Ravenous Swarm with spirit gems.'], source: SKILLS },
      { what: 'Gold', text: ['A sceptre with more + to minion skills.', 'Keep 11,000 for the tree change at level 65.'], source: LEVELING },
    ],
    maps: [
      skill(['Use your best one on Bind Spectre, for the Plague Harvester.', 'Then raise that gem, Unearth and Pain Offering.', 'Sell the rest at the Currency Exchange.']),
      spirit(['Raise Ravenous Swarm, then Convalescence and Raging Spirits.', 'Sell the rest.']),
      gold.maps,
    ],
  },
  remnants: stones({
    act1: { tangle: 'Cut Essence Drain at level 6.', consort: 'Use it on your sceptre.', ramparts: 'Raise Skeletal Sniper.', manor: 'Use it on a white sceptre. Hold it if it gives more minion levels.' },
    act2: { outskirts: 'Cut Raging Spirits.', gates: 'Keep it for your Plague Harvester gem.', badlands: 'Use it on Ravenous Swarm, then add Brutality II.' },
    act3: { waterways: 'Raise Ravenous Swarm.', jungle: 'Cut Feeding Frenzy I.', crypts: 'Raise Unearth.', kopec: 'Raise Ravenous Swarm.', aggorat: 'Raise your Vaal Guard gem.' },
    act4: { kin: 'Keep it for your Plague Harvester gem.', kedge: 'Cut Feeding Frenzy II.', ngakanu: 'Keep it for your Plague Harvester gem.' },
  }),
  unlocks: {
    act3: [{
      what: 'Your first spectre: a Vaal Guard', source: BIND,
      text: [
        'Have an Uncut Skill Gem of level 7 or higher and 41 Intelligence before you go to Utzaal.',
        'Kill a Vaal Guard that throws grenades.',
        'Use the uncut gem, pick Bind Spectre and choose that corpse. Read its Spirit cost first.',
        'Not enough Spirit? Switch off Skeletal Snipers.',
        'The gem keeps that monster. A different monster needs a new gem.',
      ],
    }],
    maps: [
      {
        what: 'Your final spectres: Plague Harvesters', source: SPECTRES,
        text: [
          'Get 252 Spirit free for three of them, at 84 each.',
          'Go to Mawdun Quarry or The Dreadnought in Act 2. No source says how you travel back there from maps.',
          'Kill a Plague Harvester and bind its corpse with your best uncut gem.',
          'Move your supports over and set the count to three.',
        ],
      },
      anoint('Warlord Leader', 65, ['Concentrated Liquid Fear', 'Concentrated Liquid Fear', 'Liquid Paranoia'], '1.9 Divine Orbs'),
      OLROTH,
    ],
  },
  bases: {
    act1: [
      ...weapon(['Level 1: Rattling Sceptre. It comes with Skeletal Warriors. None? Buy one from Una.', 'Level 12: Lupine Sceptre (24 Int), only if it has more minion levels.']),
      { what: 'Armour', text: 'Energy shield pieces with life and resistances.', source: POB },
    ],
    act2: weapon('Level 21: Ochre Sceptre (40 Int).'),
    act3: [...weapon('Level 33: Devouring Sceptre (60 Int).'), { what: 'Focus', text: 'Level 33: Voodoo Focus (48 Int).', source: POB }],
    act4: weapon('Level 45: Devotional Sceptre (26 Str, 63 Int).'),
    act5: weapon('Level 54: Aromatic Sceptre (96 Int). Your passives give 85, so wear 11 Intelligence.'),
    act6: weapon(['Level 58: Chronal Sceptre (102 Int).', 'Level 61: Hallowed Sceptre (108 Int). Wear the Intelligence you miss.']),
    maps: [
      ...weapon('Hallowed or Chronal Sceptre with + to minion skills.'),
      { what: 'Focus', text: 'Level 75: Sacred Focus (107 Int).', source: POB },
      { what: 'Armour', text: 'Energy shield pieces, the highest your Intelligence allows. The boots are Bones of Ullr.', source: POB },
    ],
  },
  missing: {
    act1: BETTER('Gamble for one at Finn.'),
    act2: BETTER('Gamble for one at Risu.'),
    act3: BETTER('Gamble for one at Alva.'),
    act4: [{ what: 'A better weapon', text: ['Look for a sceptre with + to minion skills at Servitor Marius in Arastas.', 'None there? Buy one with Instant Buyout on the trade site.'], source: NPCS }],
    act5: [{ what: 'A better weapon', text: ['Buy a sceptre with + to minion skills with Instant Buyout on the trade site.', 'Can’t pay? Gamble for one at Alva in the Ziggurat Encampment, Act 3.'], source: NPCS }],
    maps: [{ what: 'Spirit for the third Plague Harvester', text: ['Keep your Vaal Guards until then.', 'Take Beidat’s Will at your 3rd Ascendancy.', 'Look for Spirit on your sceptre, body armour and amulet.'], source: GUIDE }],
  },
  orbs: {
    act1: [orb(LESSER, 'Keep', 'It is for Ravenous Swarm in Act 2.'), orb(PRISM, 'Keep', FOR_LATER)],
    act2: [orb(LESSER, 'Use', 'On Ravenous Swarm, for Brutality II.'), orb(PRISM, 'Keep', FOR_LATER)],
    act3: [orb(LESSER, 'Use', 'On your Vaal Guard gem, for a third support.'), orb(PRISM, 'Keep', FOR_LATER)],
    act4: [orb(LESSER, 'Use', 'On Unearth.'), orb(GREATER, 'Keep', FOR_LATER), orb(PRISM, 'Keep', FOR_LATER)],
    act5: [orb(LESSER, 'Keep', FOR_LATER), orb(GREATER, 'Keep', FOR_LATER), orb(PRISM, 'Keep', FOR_LATER)],
    maps: [
      orb('Perfect Jeweller’s Orb', 'Use', 'On your Plague Harvester gem, then Ravenous Swarm. Sell the rest.', GUIDE),
      orb(GREATER, 'Use', 'On your Plague Harvester gem, then Ravenous Swarm. Sell the rest.', GUIDE),
      orb(LESSER, 'Use', 'On your Plague Harvester gem, Ravenous Swarm, then Unearth. Sell the rest.', GUIDE),
      orb(PRISM, 'Use', 'On your Plague Harvester gem, then Ravenous Swarm. Sell the rest.', GUIDE),
    ],
  },
  keep: [KEEP],
  keepMaps: [KEEP, { what: 'Liquid Emotions', act: 'Keep', text: 'The ones for Warlord Leader, listed under Unlock these. Sell every other one.', source: GUIDE }],
  farming: {
    'Act 1': [{ what: 'Weapon', text: 'Check Una for a sceptre with + to minion skills at every new level.', source: LEVELING }],
    'Act 2': [{ what: 'Weapon', text: 'Check Zarka for a sceptre with + to minion skills at every new level. Zarka sells the caster weapons.', source: SELLERS(2, '12 Dec') }],
    'Act 3': [{ what: 'Weapon and armour', text: 'Check Servi for a sceptre at every new level. Armour: the hidden camp in Jungle Ruins.', source: SELLERS(3, 'Dec 2026') }],
    'Act 4': [{ what: 'Weapon and armour', text: 'Check Servitor Marius in Arastas for a sceptre. Armour: Dannig.', source: SELLERS(4, 'Dec 2026') }],
    'Act 5': [{ what: 'Weapon', text: 'No seller in Act 5 is known to sell sceptres. Buy one on the trade site.', source: NPCS }],
  },
};
