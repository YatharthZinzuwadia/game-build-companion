// Tiers of every rated build and the best build of each class. Research and method: average of published tier lists for 1.0 or later.
// No tier without a list behind it. Popularity never moves a tier.
export const TIERS = ['S', 'A', 'B', 'C', 'D'] as const;
export type Tier = (typeof TIERS)[number];

/** A published tier list. Builds name the ones that rate them by key. */
export type TierList = { name: string; date: string; url: string };
export const LISTS: Record<string, TierList> = {
  metaroad:    { name: 'MetaRoad (five lists averaged)', date: '26 Dec', url: 'https://metaroad.gg/poe2/meta/poe2-1-0-league-starter-tier-list' },
  rankedboost: { name: 'RankedBoost', date: '19 Dec', url: 'https://rankedboost.com/path-of-exile-2/builds/' },
  pacestat:    { name: 'PaceStat', date: '22 Dec', url: 'https://www.pacestat.com/poe2' },
  p2b:         { name: 'PathofExile2Build endgame grades', date: '20 Dec', url: 'https://pathofexile2build.com/tier-list' },
};

export type Ranked = {
  id: string;
  classId: string;
  ascendancyId: string;
  name: string;
  /** null = no list rates it. */
  tier: Tier | null;
  lists: string[];
  /** leveling = rated only for the start of a league, endgame = also for maps or bosses. */
  phase: 'leveling' | 'endgame';
  difficulty?: 'Easy' | 'Medium' | 'Hard';
  /** Id of our own guide for it. */
  guide?: string;
};
/** Tier of each class: that of its best build. */
export const CLASS_TIER: Record<string, Tier> = { duelist: 'S', monk: 'S', ranger: 'S', mercenary: 'S', shadow: 'S', warrior: 'A', witch: 'A', huntress: 'A', sorceress: 'B', druid: 'B' };
/** The best builds overall, in order. */
export const TOP = ['duelist-eviscerate', 'monk-poisonburst', 'monk-chaos-daggers', 'shadow-gas-arrow', 'ranger-poison-bow', 'shadow-traps', 'mercenary-tactician'];
export const RANKED: Ranked[] = [
  { id: 'duelist-eviscerate', classId: 'duelist', ascendancyId: 'master-at-arms', name: 'Eviscerate', tier: 'S', lists: ['metaroad', 'rankedboost'], phase: 'endgame', difficulty: 'Medium', guide: 'duel' },
  { id: 'duelist-cyclone', classId: 'duelist', ascendancyId: 'master-at-arms', name: 'Cyclone', tier: 'A', lists: ['pacestat', 'rankedboost'], phase: 'endgame', difficulty: 'Medium' },
  { id: 'duelist-charged-knight', classId: 'duelist', ascendancyId: 'knight', name: 'Charged Slash', tier: 'B', lists: ['rankedboost'], phase: 'endgame' },
  { id: 'duelist-squire', classId: 'duelist', ascendancyId: 'knight', name: 'Squire', tier: 'C', lists: ['metaroad'], phase: 'endgame', difficulty: 'Medium' },

  { id: 'monk-poisonburst', classId: 'monk', ascendancyId: 'acolyte-of-chayula', name: 'Poisonburst Arrow', tier: 'S', lists: ['metaroad'], phase: 'endgame', difficulty: 'Medium', guide: 'monk' },
  { id: 'monk-chaos-daggers', classId: 'monk', ascendancyId: 'acolyte-of-chayula', name: 'Chaos daggers', tier: 'S', lists: ['metaroad'], phase: 'endgame' },
  { id: 'monk-whirling-assault', classId: 'monk', ascendancyId: 'martial-artist', name: 'Whirling Assault', tier: 'A', lists: ['metaroad', 'rankedboost'], phase: 'endgame', difficulty: 'Hard' },
  { id: 'monk-whirling-blades', classId: 'monk', ascendancyId: 'acolyte-of-chayula', name: 'Whirling Blades', tier: 'B', lists: ['pacestat', 'rankedboost'], phase: 'endgame', difficulty: 'Medium', guide: 'monk-wb' },
  { id: 'monk-invoker', classId: 'monk', ascendancyId: 'invoker', name: 'Elemental Expression', tier: 'C', lists: ['metaroad'], phase: 'leveling' },

  { id: 'ranger-poison-bow', classId: 'ranger', ascendancyId: 'pathfinder', name: 'Poison bow', tier: 'S', lists: ['metaroad', 'rankedboost'], phase: 'endgame', difficulty: 'Easy' },
  { id: 'ranger-ice-shot', classId: 'ranger', ascendancyId: 'deadeye', name: 'Ice Shot', tier: 'A', lists: ['metaroad', 'rankedboost'], phase: 'endgame', difficulty: 'Easy', guide: 'ranger' },
  { id: 'ranger-lightning-arrow', classId: 'ranger', ascendancyId: 'deadeye', name: 'Lightning Arrow', tier: 'A', lists: ['metaroad', 'rankedboost'], phase: 'endgame', difficulty: 'Easy' },

  { id: 'mercenary-tactician', classId: 'mercenary', ascendancyId: 'tactician', name: 'Crossbow', tier: 'S', lists: ['metaroad', 'rankedboost'], phase: 'endgame', difficulty: 'Easy' },
  { id: 'mercenary-incendiary', classId: 'mercenary', ascendancyId: 'gemling-legionnaire', name: 'Incendiary Shot', tier: 'A', lists: ['metaroad', 'rankedboost'], phase: 'endgame', difficulty: 'Easy', guide: 'mercenary' },
  { id: 'mercenary-witchhunter', classId: 'mercenary', ascendancyId: 'witchhunter', name: 'Permafrost Bolts', tier: 'C', lists: ['metaroad', 'rankedboost'], phase: 'endgame', difficulty: 'Medium' },

  { id: 'warrior-sunder', classId: 'warrior', ascendancyId: 'titan', name: 'Sunder', tier: 'A', lists: ['metaroad', 'rankedboost'], phase: 'endgame', difficulty: 'Medium', guide: 'warrior' },
  { id: 'warrior-shield-wall', classId: 'warrior', ascendancyId: 'warbringer', name: 'Shield Wall', tier: 'A', lists: ['metaroad', 'rankedboost'], phase: 'endgame', difficulty: 'Easy' },
  { id: 'warrior-smith', classId: 'warrior', ascendancyId: 'smith-of-kitava', name: 'Shield Wall', tier: 'C', lists: ['metaroad', 'rankedboost'], phase: 'endgame' },

  { id: 'shadow-gas-arrow', classId: 'shadow', ascendancyId: 'infiltrator', name: 'Gas Arrow', tier: 'S', lists: ['metaroad'], phase: 'endgame', difficulty: 'Medium', guide: 'shadow' },
  { id: 'shadow-traps', classId: 'shadow', ascendancyId: 'infiltrator', name: 'Traps', tier: 'S', lists: ['metaroad', 'rankedboost'], phase: 'endgame', difficulty: 'Easy' },
  { id: 'shadow-dagger-assassin', classId: 'shadow', ascendancyId: 'assassin', name: 'Daggers', tier: 'B', lists: ['metaroad', 'rankedboost'], phase: 'endgame', difficulty: 'Medium' },

  { id: 'witch-minions', classId: 'witch', ascendancyId: 'infernalist', name: 'Spectre Minions', tier: 'A', lists: ['metaroad', 'rankedboost'], phase: 'endgame', difficulty: 'Easy', guide: 'witch' },
  { id: 'witch-essence-drain', classId: 'witch', ascendancyId: 'lich', name: 'Essence Drain', tier: 'A', lists: ['metaroad', 'rankedboost'], phase: 'endgame', difficulty: 'Easy' },
  { id: 'witch-blood-mage', classId: 'witch', ascendancyId: 'blood-mage', name: 'Exsanguinate', tier: 'C', lists: ['metaroad', 'rankedboost'], phase: 'endgame', difficulty: 'Hard' },

  { id: 'huntress-beast', classId: 'huntress', ascendancyId: 'spirit-walker', name: 'Tamed Beast', tier: 'A', lists: ['metaroad', 'rankedboost'], phase: 'endgame', difficulty: 'Medium', guide: 'huntress' },
  { id: 'huntress-lightning-spear', classId: 'huntress', ascendancyId: 'amazon', name: 'Lightning Spear', tier: 'A', lists: ['metaroad', 'rankedboost'], phase: 'endgame', difficulty: 'Easy' },
  { id: 'huntress-ritualist', classId: 'huntress', ascendancyId: 'ritualist', name: 'Radiant Grief', tier: 'C', lists: ['metaroad', 'rankedboost'], phase: 'endgame', difficulty: 'Easy' },

  { id: 'sorceress-comet', classId: 'sorceress', ascendancyId: 'stormweaver', name: 'Spark Comet', tier: 'B', lists: ['metaroad', 'rankedboost'], phase: 'endgame', difficulty: 'Medium', guide: 'sorceress' },
  { id: 'sorceress-disciple', classId: 'sorceress', ascendancyId: 'disciple-of-varashta', name: 'Djinn and minions', tier: 'B', lists: ['metaroad'], phase: 'endgame', difficulty: 'Medium' },
  { id: 'sorceress-chronomancer', classId: 'sorceress', ascendancyId: 'chronomancer', name: 'Snap Comet', tier: 'C', lists: ['metaroad'], phase: 'endgame', difficulty: 'Hard' },

  { id: 'druid-plants', classId: 'druid', ascendancyId: 'oracle', name: 'Plants', tier: 'B', lists: ['metaroad', 'rankedboost'], phase: 'endgame', difficulty: 'Medium' },
  { id: 'druid-bear', classId: 'druid', ascendancyId: 'shaman', name: 'Bear and volcano', tier: 'B', lists: ['metaroad'], phase: 'leveling', difficulty: 'Easy' },
  { id: 'druid-calamity', classId: 'druid', ascendancyId: 'shaman', name: 'Walking Calamity', tier: 'B', lists: ['pacestat', 'rankedboost'], phase: 'endgame', difficulty: 'Medium' },
  { id: 'druid-sunder-totem', classId: 'druid', ascendancyId: 'shaman', name: 'Sunder Totem', tier: null, lists: [], phase: 'endgame', difficulty: 'Easy', guide: 'druid' },
];

export type ClassPick = {
  classId: string;
  /** Ids of RANKED. */
  best: string;
  why: string;
  lists: string[];
  runnersUp: { id: string; why: string; /** Left out when no source shows it winning at anything. */ wins?: 'levelling' | 'bosses' | 'low budget' }[];
  /** Set when the lists disagree or it is close. */
  note?: string;
  /** Set when our own guide is not the best build of the class. */
  notOurs?: string;
};
export const CLASS_PICKS: ClassPick[] = [
  { classId: 'duelist', best: 'duelist-eviscerate', lists: ['metaroad', 'rankedboost'],
    why: 'Top average of any Duelist build, and 4 of 5 on bosses at RankedBoost against 2 of 5 for Cyclone.',
    note: 'Lists disagree: PaceStat has Cyclone at S and Eviscerate at B, and Cyclone was buffed on 23 Dec.',
    runnersUp: [
      { id: 'duelist-cyclone', why: 'ConquestCapped rates it S for starting a league, with a strong campaign.', wins: 'levelling' },
      { id: 'duelist-charged-knight', why: 'Cheapest Duelist to finish: about 1.1 Divine of last upgrades.', wins: 'low budget' },
    ] },
  { classId: 'monk', best: 'monk-poisonburst', lists: ['metaroad'],
    why: 'S on all five lists, about 6 Exalted to start and no unique needed.',
    runnersUp: [
      { id: 'monk-chaos-daggers', why: 'Also S on all five lists.' },
      { id: 'monk-whirling-assault', why: 'The best Monk outside the Chayula, but harder and about 35 Divine to finish.' },
      { id: 'monk-whirling-blades', why: 'Our second Monk guide. 4 of 5 on bosses at RankedBoost.' },
    ] },
  { classId: 'ranger', best: 'ranger-poison-bow', lists: ['metaroad', 'rankedboost'],
    why: 'Averages S across six lists and needs one button in maps, but it has little armour.',
    note: 'Close: PathofExile2Build and RaidRelay prefer the Deadeye.',
    notOurs: 'Our full guide is Ice Shot Deadeye (A). It is sturdier and far more played, but rated lower.',
    runnersUp: [
      { id: 'ranger-ice-shot', why: 'Our guide. About 1.1 Divine of last upgrades against 1.9.', wins: 'low budget' },
      { id: 'ranger-lightning-arrow', why: 'Its main skill works from level 1.', wins: 'levelling' },
    ] },
  { classId: 'mercenary', best: 'mercenary-tactician', lists: ['metaroad', 'rankedboost'],
    why: 'S on all five league-start lists, the best grades of any Mercenary build.',
    notOurs: 'Our full guide is Incendiary Shot Gemling (A). It is cheaper and far more played, but rated lower.',
    runnersUp: [
      { id: 'mercenary-incendiary', why: 'Our guide. About 0.4 Divine of last upgrades against 5.8.', wins: 'low budget' },
    ] },
  { classId: 'shadow', best: 'shadow-gas-arrow', lists: ['metaroad'],
    why: 'S on all five lists. You level with traps and switch to it at 65.',
    runnersUp: [
      { id: 'shadow-traps', why: 'PaceStat lists it for bosses (not Gas Arrow), and RankedBoost gives it 5 of 5 there.', wins: 'bosses' },
      { id: 'shadow-dagger-assassin', why: 'The best Assassin, but fragile early.' },
    ] },
  { classId: 'warrior', best: 'warrior-sunder', lists: ['metaroad', 'rankedboost', 'p2b'],
    why: 'Level with the Warbringer on average, and ahead on endgame grade (Titan S, Warbringer A).',
    runnersUp: [
      { id: 'warrior-shield-wall', why: 'Easier, tougher, and about 0.3 Divine of last upgrades.', wins: 'low budget' },
    ] },
  { classId: 'witch', best: 'witch-minions', lists: ['metaroad', 'rankedboost'],
    why: 'Your minions fight for you, and it gets 5 of 5 on bosses at RankedBoost.',
    runnersUp: [
      { id: 'witch-essence-drain', why: 'Main skill from level 6 and about 1 Divine of last upgrades.', wins: 'levelling' },
    ] },
  { classId: 'huntress', best: 'huntress-beast', lists: ['metaroad', 'rankedboost'],
    why: 'Level with the Amazon on average, and better on bosses (3 of 5 against 2).',
    runnersUp: [
      { id: 'huntress-lightning-spear', why: 'Main skill from level 6, while the tamed beast only starts at 38.', wins: 'levelling' },
    ] },
  { classId: 'sorceress', best: 'sorceress-comet', lists: ['metaroad', 'rankedboost', 'p2b'],
    why: 'No Sorceress build rates above B. This one has the better endgame grade (A against B).',
    runnersUp: [
      { id: 'sorceress-disciple', why: 'Level on average and very tough, but it lost much of its damage.' },
    ] },
  { classId: 'druid', best: 'druid-plants', lists: ['metaroad', 'rankedboost'],
    why: 'No Druid build rates above B. Plants are the best of them, with one button in maps and two on bosses.',
    notOurs: 'Our full guide is the Sunder Totem Shaman. No tier list rates it.',
    runnersUp: [
      { id: 'druid-bear', why: 'Level on average, and rated Easy.' },
      { id: 'druid-calamity', why: '5 of 5 on toughness at RankedBoost.' },
    ] },
];

export const TIER_NOTE = 'Average of 1.0 tier lists. Lists are opinions, not damage tests, and most grade how a build starts a league. How many people play a build never moves its tier.';
/** Shown once, with the sources. */
export const LISTS_NOTE = 'The lists are not independent: some build on each other, some grade a whole ascendancy, and none has re-graded since patch 1.0.1, which buffed Cyclone and traps.';

export const rankedById = (id: string) => RANKED.find((r) => r.id === id);
export const pickOf = (classId: string) => CLASS_PICKS.find((p) => p.classId === classId);
/** Rated builds of a class, best tier first. */
export const rankedOf = (classId: string) => RANKED.filter((r) => r.classId === classId)
  .sort((a, b) => (a.tier ? TIERS.indexOf(a.tier) : TIERS.length) - (b.tier ? TIERS.indexOf(b.tier) : TIERS.length));
