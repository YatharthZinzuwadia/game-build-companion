// Jewels, crafting and what to do with gear you won't wear. Shown on /crafting, and per build on the Loot tab.
// One order per find, never a choice. Every row needs a source for game version 1.0 or later.
import type { Advice, Source } from '../lib/types.ts';

const cc = (page: string, name: string): Source => [`https://conquestcapped.com/guides/path-of-exile-2/${page}/`, name];
const CRAFT: Source = ['https://maxroll.gg/poe2/resources/how-to-craft-in-path-of-exile-2', 'Crafting guide, 11 Dec'];
const FORGE: Source = ['https://www.gamesteed.org/guide/path-of-exile-2-forgemasters-bench-guide', 'Forgemaster’s Bench, 22 Dec'];
const BENCH: Source = ['https://maxroll.gg/poe2/resources/reforging-bench-guide', 'Bench guide, 11 Dec'];
const SALVAGE: Source = ['https://games.gg/path-of-exile-2/guides/path-of-exile-2-salvage-bench-how-to-salvage-and-disenchant-items/', 'Salvage guide, 23 Dec'];
const JEWEL_GUIDE = cc('best-jewels', 'Jewel guide, 17 Dec');
const pob = (file: string): Source => [`https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/blob/cce19dd/src/Data/${file}`, 'Path of Building data'];

/** Which jewels a build wants, most wanted first. `lines` are the game's words, best first. The number of sockets comes from its passive order. */
export type JewelPlan = { wants: { colour: 'Ruby' | 'Emerald' | 'Sapphire'; lines: string[] }[]; proof: string; sources: Source[] };
export const JEWELS: Record<string, JewelPlan> = {
  duel: {
    wants: [{ colour: 'Ruby', lines: ['increased Global Physical Damage', 'increased Melee Damage', 'Gain 1 Rage on Melee Hit', 'increased Damage with Swords', 'increased Attack Damage'] }],
    proof: 'Worn by two strong players of this build, and named by a jewel guide.',
    sources: [['https://www.poebuilds.cc/poe2/build/sFEJmk6raCM', 'Player 1, 16 Dec'], ['https://www.poebuilds.cc/poe2/build/IVPeXBKNT2A', 'Player 2, 17 Dec'], JEWEL_GUIDE],
  },
  monk: {
    wants: [{ colour: 'Emerald', lines: ['increased Magnitude of Poison you inflict', 'increased Attack Speed', 'increased Damage with Bows', 'increased Projectile Damage'] }],
    proof: 'Worn by two strong players of this build, and named by a jewel guide.',
    sources: [['https://www.poebuilds.cc/poe2/build/wFSaoY38KQw', 'Player 1, 18 Dec'], ['https://www.poebuilds.cc/poe2/build/h1hfMg1Lyi0', 'Player 2, 10 Dec'], JEWEL_GUIDE],
  },
  'monk-wb': {
    wants: [
      { colour: 'Sapphire', lines: ['increased Chaos Damage', 'increased maximum Energy Shield', 'increased Mana Regeneration Rate'] },
      { colour: 'Emerald', lines: ['increased Attack Speed', 'increased Evasion Rating'] },
    ],
    proof: 'Its guide wears two Sapphires and one Emerald with these lines.',
    sources: [['https://rankedboost.com/path-of-exile-2/builds/whirling-blades-acolyte-of-chayula/', 'Whirling Blades guide, 21 Dec'], pob('ModJewel.lua')],
  },
  druid: {
    wants: [{ colour: 'Ruby', lines: ['increased Totem Damage', 'increased Attack Damage', 'increased Global Physical Damage', 'to Maximum Rage'] }],
    proof: 'The kinds of damage its guide asks for. The order among them is our own.',
    sources: [['https://www.poe-vault.com/poe2/druid/shaman/rage-totems-build-guide', 'Druid endgame guide, 20 Dec'], pob('ModJewel.lua')],
  },
  mercenary: {
    wants: [{ colour: 'Sapphire', lines: ['increased Ignite Magnitude', 'Damaging Ailments deal damage faster', 'increased Magnitude of Ailments you inflict'] }],
    proof: 'Its guide asks for ignite magnitude, then faster ailments. A Sapphire is the only colour that can have both.',
    sources: [['https://conquestcapped.com/guides/path-of-exile-2/incendiary-shot-gemling-build/', 'Mercenary guide, 16 Dec'], pob('ModJewel.lua')],
  },
  ranger: {
    wants: [{ colour: 'Emerald', lines: ['increased Projectile Damage', 'increased Attack Speed', 'increased Critical Damage Bonus'] }],
    proof: 'Thin evidence: one strong player and one tier page.',
    sources: [['https://www.poebuilds.cc/poe2/build/qDwLWa-AIDo', 'Player, 21 Dec'], ['https://rankedboost.com/path-of-exile-2/builds/ice-shot-deadeye/', 'Build page, 21 Dec']],
  },
  shadow: {
    wants: [
      { colour: 'Emerald', lines: ['Blind Enemies on Hit while you have a Ruby and a Sapphire socketed in your tree'] },
      { colour: 'Ruby', lines: ['Damage Penetrates Fire Resistance', 'increased Fire Damage'] },
      { colour: 'Sapphire', lines: ['increased Elemental Damage'] },
      { colour: 'Emerald', lines: ['increased Elemental Damage', 'increased Attack Speed', 'increased Damage with Bows', 'increased Projectile Damage'] },
    ],
    proof: 'The blind line isn’t found on dropped jewels: Potent Liquid Melancholy adds it. It works only with all three colours in your tree. The damage lines are what the guide names for strong players.',
    sources: [['https://conquestcapped.com/guides/path-of-exile-2/gas-arrow-infiltrator-build/', 'Shadow guide, 16 Dec'], ['https://conquestcapped.com/guides/path-of-exile-2/liquid-emotions/', 'Liquid Emotions, 13 Dec'], pob('ModJewel.lua')],
  },
  witch: {
    wants: [{ colour: 'Sapphire', lines: ['Minions deal increased Damage', 'increased maximum Energy Shield', 'Minions have increased Attack and Cast Speed'] }],
    proof: 'The three lines its guide asks for. A Sapphire can have all of them.',
    sources: [['https://conquestcapped.com/guides/path-of-exile-2/minion-infernalist-build/', 'Minion Infernalist guide, 16 Dec'], pob('ModJewel.lua')],
  },
  huntress: {
    wants: [{ colour: 'Sapphire', lines: ['Minions deal increased Damage', 'Minions have increased Attack and Cast Speed', 'increased maximum Energy Shield', 'Minions have increased Critical Damage Bonus'] }],
    proof: 'Its two build guides ask for two Sapphires. These are the lines they name between them.',
    sources: [['https://rankedboost.com/path-of-exile-2/builds/tame-beast-spirit-walker/', 'Tame Beast guide, 21 Dec'], ['https://poe-vault.com/poe2/huntress/spirit-walker/tamed-boss-beast-build-guide', 'Tamed boss beast, 26 Dec'], pob('ModJewel.lua')],
  },
  sorceress: {
    wants: [{ colour: 'Sapphire', lines: ['increased Spell Damage', 'increased maximum Energy Shield', 'increased Cast Speed', 'increased Elemental Damage'] }],
    proof: 'A jewel guide names Sapphires for casters. The order of the lines is our own.',
    sources: [JEWEL_GUIDE, pob('ModJewel.lua')],
  },
  warrior: {
    wants: [{ colour: 'Ruby', lines: ['increased Melee Damage', 'increased Armour', 'increased Global Physical Damage'] }],
    proof: 'Its planner asks for melee damage and armour. Physical damage is our own addition: your slams are physical.',
    sources: [['https://exilesbase.com/poe2/build/slam-titan-leveling-endgame-IgraqlOgZx', 'Warrior planner, 23 Dec'], pob('ModJewel.lua')],
  },
};

export const JEWEL_NOTE = 'Every good line can roll on a jewel you find at level 1, and lines have no tiers. A good one from Act 1 is still good in maps.';

export const JEWEL_BASIS = 'The orders are our own, worked out from the linked rules and each build’s passive order. Not tested in game.';

/** What to do with a jewel. The first row that fits counts. `keep` is what this build wants; the page for everyone leaves it out. */
export const jewelOrders = (keep?: { colours: string[]; sockets: number }): Advice[] => {
  const mine = keep ? keep.colours.join(' or ') : 'jewel of a colour your build wants';
  return [
    { what: 'A unique, a Time-Lost jewel', act: 'Keep', text: 'In your stash. You can’t craft one. Several builds use Heart of the Well late.', source: JEWEL_GUIDE },
    { what: 'White, any colour', act: 'Sell', text: 'To any vendor, for gold. White items can’t be disenchanted or combined.', source: SALVAGE },
    keep
      ? { what: `Blue or yellow ${mine}, with a line above`, act: 'Keep', text: `Your best ${keep.sockets === 1 ? 'one' : keep.sockets}, in your stash until the socket opens. Two of the lines beat one.`, source: JEWEL_GUIDE }
      : { what: 'Blue or yellow, with a line your build wants', act: 'Keep', text: 'As many as your build has sockets, in your stash until they open. The lines are in the table below.', source: JEWEL_GUIDE },
    { what: 'One that another of your characters wants', act: 'Keep', text: 'All your characters share the stash. The Crafting page lists the lines for every build.', source: JEWEL_GUIDE },
    { what: `Any other blue or yellow ${mine}`, act: 'Combine', text: 'Three of one colour and rarity at a time, into a new one. The Forgemaster’s Bench opens in Act 3. Stash them until then.', source: BENCH },
    { what: 'Diamond', act: 'Keep', text: 'If it has a line your build wants. It fits like any other jewel. No such line? Disenchant it.', source: pob('ModJewel.lua') },
    ...(keep?.colours.length === 3 ? [] : [{ what: 'Every other colour', act: 'Disenchant', text: 'All of them. Blue gives a Transmutation Shard, yellow a Regal Shard.', source: SALVAGE }]),
  ];
};

/** Longer jobs, step by step. */
export const JEWEL_JOBS: { name: string; steps: string[]; sources: Source[] }[] = [
  {
    name: 'Put a jewel in its socket',
    steps: [
      'Take the socket on the passive tree with a normal point. Weapon set points don’t work on it.',
      'Take your best jewel from the stash.',
      'Blue with only one line? Use an Orb of Augmentation: it adds the second.',
      'Both lines good? Use a Regal Orb: the jewel turns yellow and gets a third. One bad line? Don’t.',
      'Open the passive tree and put the jewel in the socket. You can take it out again for free.',
      'After Act 6: use an Exalted Orb for the fourth line. That is the most a jewel holds.',
    ],
    sources: [CRAFT, JEWEL_GUIDE],
  },
  {
    name: 'Combine three jewels into one',
    steps: [
      'Unlock the bench in Act 3: find The Molten Vault in The Drowned City, kill Mektul and bring the Hammer of Kamasa to Oswald.',
      'Open the Forgemaster’s Bench. Varric’s Reforging Bench is a different one.',
      'Put in three jewels of one colour and one rarity: three blue Rubies, or three yellow Emeralds.',
      'You get one new jewel of that colour and rarity. The three are gone for good.',
      'Have The Hooded One identify it, for free. Then follow the orders for jewels again.',
    ],
    sources: [BENCH],
  },
];

export const JEWEL_NEVER: Advice[] = [
  { what: 'Never', text: ['Spend an orb on a jewel before you have a socket.', 'Use Greater or Perfect orbs on a jewel: its lines have no tiers, so you gain nothing.', 'Use a Vaal Orb on a jewel you would miss: the result is random, and it can’t be changed after.', 'Combine a Ruby, an Emerald and a Sapphire into a Diamond: it rolls from 158 lines instead of 53, so a good one is far less likely.'], source: CRAFT },
];

/** Rings and charms share the jewels' names. */
export const NAMESAKES: Advice[] = [
  { what: '“Ruby”, “Emerald”, “Sapphire”', act: 'Jewel', text: 'It goes in a jewel socket on the passive tree.', source: JEWEL_GUIDE },
  { what: '“Ruby Ring”, “Sapphire Ring”', act: 'Ring', text: '20 to 30% fire or cold resistance. Keep your best one of each for bosses of that kind, and wear it while that resistance is your lowest. Other blue and yellow ones: sell to Renly in Act 1, disenchant later. White: sell.', source: pob('Bases/ring.lua') },
  { what: '“Ruby Charm”, “Sapphire Charm”', act: 'Charm', text: 'It goes on your belt and gives 25% fire or cold resistance for 4 seconds when that damage hits you. Keep one of each for bosses. Sell the rest. The Druid wears none.', source: pob('Bases/flask.lua') },
];

// Gear: where spare items go, and how to make a weapon.
const LEVELING: Source = ['https://maxroll.gg/poe2/getting-started/comprehensive-league-start-leveling-guide', 'Leveling guide, 11 Dec'];
const CAMPAIGN: Source = ['https://maxroll.gg/poe2/getting-started/path-of-exile-2-campaign-guide', 'Campaign guide, 12 Dec'];
const WEAPONS = cc('best-leveling-weapons', 'Leveling weapons, 17 Dec');
const ORBS = cc('crafting', 'Orb guide, 13 Dec');
const BONES = cc('abyssal-bones', 'Bone guide, 12 Dec');
const EXCHANGE = cc('poe-2-currency-trading', 'Trading guide, 13 Dec');
const SELL: Source = ['https://allthings.how/path-of-exile-2-how-to-sell-items/', 'Selling guide, 22 Dec'];
const SALVAGE_HOW: Source = ['https://allthings.how/path-of-exile-2-salvage-bench/', 'Salvage steps, 22 Dec'];
const VARRIC: Source = ['https://allthings.how/path-of-exile-2-reforging-bench/', 'Reforging steps, 27 Dec'];
const MARKS: Source = ['https://opiest.com/guides/poe-2-reforging-forgemarks-bloodvials-guide/', 'Forgemark guide, 18 Dec'];
const RUNES: Source = ['https://gameshorizon.com/guides/can-you-unsocket-runes-in-path-of-exile-2-1-0-answered/', 'Rune answer, 24 Dec'];

/** What to do with a spare item, whatever the build. The first row that fits counts. */
export const SPARE_ORDERS: Advice[] = [
  { what: 'A unique one of your builds uses', act: 'Keep', text: 'The list is on your Loot tab.', source: LEVELING },
  { what: 'Rubies, Emeralds and Sapphires', act: 'Jewels', text: 'They have their own list at the end of this page.', source: JEWEL_GUIDE },
  { what: 'Gear with a socket or quality', act: 'Salvage', text: 'Each socket gives an Artificer’s Shard. Quality gives Whetstones or Armourer’s Scraps.', source: SALVAGE },
  { what: 'Any other unique', act: 'Disenchant', text: 'It gives a Chance Shard.', source: SALVAGE },
  { what: 'Blue or yellow gear in Act 1', act: 'Sell', text: 'To Renly. You need the gold.', source: LEVELING },
  { what: 'Yellow gear from Act 2', act: 'Disenchant', text: 'It gives a Regal Shard, or two when it has 6 modifiers.', source: LEVELING },
  { what: 'Blue gear from Act 2', act: 'Disenchant', text: 'It gives a Transmutation Shard. More Transmutation Orbs than you use? Sell blue gear for gold instead.', source: LEVELING },
  { what: 'White gear', act: 'Leave', text: 'On the ground, unless you will craft on it today.', source: LEVELING },
  { what: 'Runes', act: 'Keep', text: 'From Act 3, three of one kind make the next better one.', source: FORGE },
  { what: 'Uncut support gems, and cut gems you stopped using', act: 'Keep', text: 'For the whole campaign.', source: LEVELING },
  { what: 'Exalted Orbs', act: 'Keep', text: 'You buy with them. Don’t craft with them in the campaign.', source: LEVELING },
  { what: 'Sanguar Resin, Thread and Oil', act: 'Use', text: 'Now, on the yellow gear you wear. They only work up to item level 35.', source: MARKS },
  { what: 'Every other Forgemark, and Bloodvials', act: 'Sell', text: 'From Act 4, at the Currency Exchange. They swap a modifier for a random one.', source: MARKS },
  { what: 'Essences you have no step for', act: 'Sell', text: 'From Act 4, at the Currency Exchange.', source: EXCHANGE },
  { what: 'Djinn Barya and Inscribed Ultimatum', act: 'Keep', text: 'They open your next Ascendancy trial.', source: CAMPAIGN },
  { what: 'Old flasks, and a second charm of one kind', act: 'Sell', text: 'To any vendor.', source: LEVELING },
];

/** A place where items turn into something else. */
export type Place = { name: string; gives: string; lost: string; steps: string[]; sources: Source[] };
export const PLACES: Place[] = [
  {
    name: 'Sell to a vendor', gives: 'Gold.', lost: 'Nothing yet: the Buyback tab returns it for the same price.',
    steps: ['Talk to any vendor in town and pick “Buy or Sell items”.', 'Ctrl-click the item. It sells at once, without asking.'], sources: [SELL],
  },
  {
    name: 'Disenchant', gives: 'Orb shards. Ten make one orb.', lost: 'The item.',
    steps: ['Talk to Una (Act 1), Zarka (2 and 6), Servi (3), Rog (4), Elwynian (5) or Doryani (maps).', 'Pick “Disenchant Items”.', 'Ctrl-click the item and press Accept. White items don’t go in.'], sources: [CAMPAIGN, SELL, SALVAGE],
  },
  {
    name: 'Salvage Bench', gives: 'An Artificer’s Shard per socket, and Whetstones or Scraps for quality.', lost: 'The item. Count a rune inside it as lost too: no source says you get it back.',
    steps: ['Unlock it in Act 1: take Finding the Forge from Renly and bring back Renly’s Smithing Tools from Ogham Village.', 'Open the bench, click the hammer, then the item. It doesn’t ask first.', 'Items without a socket or quality are greyed out. Disenchant those.'], sources: [SALVAGE_HOW, SALVAGE],
  },
  {
    name: 'Forgemaster’s Bench, from Act 3', gives: 'One new item for three.', lost: 'All three.',
    steps: ['Unlock it: kill Mektul in The Molten Vault (The Drowned City) and bring the Hammer of Kamasa to Oswald.', 'Put in three of the same base and colour. None may be corrupted.', 'Use it for spare jewels and runes. In maps also for spare charms, flasks, relics and Waystones.', 'Don’t use it on campaign gear: disenchanting gives you shards.'], sources: [FORGE, BENCH],
  },
  {
    name: 'Reforging Bench, at Varric', gives: 'A better modifier on gear you wear.', lost: 'Your one reforge on that item.',
    steps: ['Unlock it in Act 1: finish Varric’s quest Forged in Blood.', 'Take the yellow item off. Right-click the metal, then left-click the item and pick the modifier.', 'Resin goes on a weapon or quiver, Thread on armour or a belt, Oil on a ring or amulet.', 'Put on every metal you have for it first: each item can be reforged only once.', 'Put the item in the bench and press Reforge. It costs no gold.'], sources: [VARRIC, MARKS],
  },
  {
    name: 'Currency Exchange, from Act 4', gives: 'Exalted Orbs, or anything else you ask for.', lost: 'A gold fee.',
    steps: ['Go to Ange in Act 4, and to Alva in maps.', 'Sell orbs, essences, runes, uncut gems and metals. It doesn’t take gear or jewels.', 'Don’t sell gear to players: listing needs a paid stash tab.'], sources: [EXCHANGE],
  },
];

/** How to make a weapon, by level. `own` replaces the steps for a build that does something else. */
export type Craft = { from: number; to: number; name: string; steps: string[]; own?: Record<string, string[]>; sources: Source[] };
const STAFF: Source = ['https://mobalytics.gg/poe-2/profile/animeprincess/guides/1-0-caster-staff-crafting-guide', 'Staff crafting, 17 Dec'];
const ETCHER: Source = ['https://poe-vault.com/poe2/guides/currency-and-crafting', 'Currency guide'];
const ESSENCE = 'Both lines good? Use a Lesser Essence of Abrasion, or of Sorcery on a caster staff. No essence? Use a Regal Orb.';
export const CRAFTS: Craft[] = [
  {
    from: 1, to: 15, name: 'Level 1 to 15',
    steps: ['Buy a blue weapon with a damage line from Renly, on the newest base you can wear.', 'None for sale? Use an Orb of Transmutation on a white one.', 'Use an Orb of Augmentation.', ESSENCE, 'Found an Orb of Alchemy and your weapon isn’t yellow yet? Use it on a white one of your newest base.', 'Use Artificer’s Orbs until it has 2 sockets, and put Lesser Iron Runes in. On a caster staff they raise spell damage.'],
    own: { sorceress: ['Buy a blue staff with + to spell skills or spell damage from Una.', 'None for sale? Use an Orb of Transmutation on a white one.', 'Use an Orb of Augmentation.', 'Both lines good? Use a Lesser Essence of Sorcery. No essence? Use a Regal Orb.', 'Use Artificer’s Orbs until it has 2 sockets, and put Lesser Iron Runes in: they raise spell damage.'], witch: ['Buy a blue Rattling Sceptre from Una.', 'None for sale? Use an Orb of Transmutation on a white one.', 'Use an Orb of Augmentation.', 'It has + to minion skill levels, or Spirit? Use a Lesser Essence of Command. No essence? Use a Regal Orb.', 'Found an Orb of Alchemy? Use it on a white Rattling Sceptre.'] },
    sources: [LEVELING, WEAPONS, STAFF],
  },
  {
    from: 16, to: 31, name: 'Level 16 to 31',
    steps: ['Buy a blue weapon of your new base with a damage line from Shambrin. None there? Use Transmutation Orbs on white ones until one has it.', 'Use an Orb of Augmentation.', ESSENCE, 'Give it 2 sockets with Artificer’s Orbs, and put Iron Runes in.', 'Hold Alt to compare. Change only when the new one shows more damage.', 'Salvage the old one: it has sockets.'],
    own: { huntress: ['Up to level 21 craft your crossbow: a damage line, an Orb of Augmentation, a Lesser Essence of Abrasion, 2 sockets, Iron Runes.', 'At level 22 look for a sceptre with + to minion skill levels at Zarka. None there? Use Transmutation Orbs on white Rattling Sceptres until one has it.', 'Use an Orb of Augmentation, then a Lesser Essence of Command. No essence? Use a Regal Orb.', 'From level 25 it can have +2.'], sorceress: ['Look for a staff with + to spell skills at Zarka. None there? Use Transmutation Orbs on white ones until one has it.', 'Use an Orb of Augmentation, then a Lesser Essence of Sorcery. No essence? Use a Regal Orb.', 'Give it 2 sockets with Artificer’s Orbs, and put Iron Runes in.', 'At level 25 get a Chiming Staff for set II. Don’t spend orbs on it.', 'Salvage the old staff: it has sockets.'], witch: ['Look for a sceptre with + to minion skill levels at Zarka. None there? Use Transmutation Orbs on white ones until one has it.', 'Use an Orb of Augmentation.', 'Use a Lesser Essence of Command. No essence? Use a Regal Orb.', 'Change only when the new one has more minion levels, or the same and more Spirit.', 'From level 25 it can have +2.'] },
    sources: [WEAPONS, LEVELING, STAFF],
  },
  {
    from: 32, to: 44, name: 'Level 32 to 44',
    steps: ['Take your next base and follow the same steps: a damage line, Augmentation, essence, sockets, runes.', 'Use normal essences now. The Lesser ones have become too weak.', 'Use Blacksmith’s Whetstones up to 20% quality. On a caster staff: Arcanist’s Etchers.'],
    own: { huntress: ['Take your next sceptre and follow the same steps: minion levels, Augmentation, essence.', 'Use a normal Essence of Command now: allies near you deal more damage, and your pets are allies.'], sorceress: ['Take your next staff and follow the same steps: spell levels, Augmentation, essence, sockets, runes.', 'Use normal Essences of Sorcery now.', 'Use Arcanist’s Etchers up to 20% quality.'], witch: ['Take your next base and follow the same steps: minion levels, Augmentation, essence.', 'Use a normal Essence of Command now: allies near you deal more damage, and your minions are allies.'], duel: ['Up to level 40: craft your next sword the same way, with normal essences.', 'Use Blacksmith’s Whetstones up to 20% quality.', 'Level 41: buy two Greentusks. You don’t craft those.'] },
    sources: [WEAPONS, ORBS, ETCHER],
  },
  {
    from: 45, to: 64, name: 'Level 45 to 64',
    steps: ['Take your next base and follow the same steps.', 'From Act 5 use Greater Orbs of Transmutation and Augmentation: they give stronger modifiers.', 'Before your first map: use a Gnawed Jawbone on a yellow weapon with a free modifier slot, then reveal it at the Well of Souls.'],
    own: { huntress: ['Take your next sceptre and follow the same steps.', 'From Act 5 use Greater Orbs of Transmutation and Augmentation: they give stronger modifiers.', 'From level 55 it can have +3 to minion skill levels. Don’t change for less.'], sorceress: ['Take your next staff and follow the same steps.', 'From Act 5 use Greater Orbs of Transmutation and Augmentation: they give stronger modifiers.', 'Before your first map: use a Gnawed Jawbone on a yellow staff with a free modifier slot, then reveal it at the Well of Souls.'], witch: ['Take your next base and follow the same steps.', 'From Act 5 use Greater Orbs of Transmutation and Augmentation: they give stronger modifiers.', 'From level 55 it can have +3 to minion skill levels. Don’t change for less.'], shadow: ['Take your next trap base and follow the same steps.', 'From Act 5 use Greater Orbs of Transmutation and Augmentation: they give stronger modifiers.', 'Don’t use a Jawbone on it: you sell your trap at level 65.'] },
    sources: [ORBS, BONES],
  },
  {
    from: 65, to: 100, name: 'Level 65 and up',
    steps: ['Buy a blue weapon of your final base with a high damage line.', 'Use an Orb of Augmentation. Both lines good? Use a Regal Orb.', 'Use a Preserved Jawbone while it has a free modifier slot.', 'Use Whetstones up to 20% quality, then add sockets and the runes from your base list.', 'Don’t use Exalted Orbs on it: buy a better weapon with them.'],
    own: { huntress: ['Don’t craft a spear. Buy Tyranny’s Grip.', 'Sceptre: buy a blue Rattling Sceptre with +3 or more to minion skill levels.', 'Use an Orb of Augmentation, then a Greater Essence of Command. No essence? Use a Regal Orb.', 'Add sockets and put in Primate Idols.', 'Don’t use Exalted Orbs on it: buy a better one with them.'], sorceress: ['Buy a blue staff with the most + to all spell skills you can pay for.', 'Use an Orb of Augmentation, then a Greater Essence of Sorcery.', 'Use a Preserved Jawbone, then reveal it at the Well of Souls.', 'Add 2 sockets and Iron Runes. Use Arcanist’s Etchers up to 20% quality.', 'Don’t use Exalted Orbs on it: buy a better one with them.'], witch: ['Buy a blue Hallowed or Chronal Sceptre with +3 or more to minion skill levels.', 'Use an Orb of Augmentation, then a Greater Essence of Command. No essence? Use a Regal Orb.', 'Add sockets and put in Primate Idols.', 'Don’t use Exalted Orbs on it: buy a better one with them.'], shadow: ['Don’t craft a bow. Buy The Flame of Hope.', 'Use Whetstones on it up to 20% quality.'] },
    sources: [cc('weapon-crafting', 'Weapon crafting, 21 Dec'), BONES, ORBS, STAFF],
  },
];

export const LOST: Advice[] = [
  { what: 'A new rune in a filled socket', text: 'It destroys the old rune.', source: RUNES },
  { what: 'Orb of Alchemy on a blue item', text: 'It throws away the modifiers the item had.', source: ORBS },
  { what: 'Vaal Orb', text: 'The item can never be changed again.', source: ORBS },
];
