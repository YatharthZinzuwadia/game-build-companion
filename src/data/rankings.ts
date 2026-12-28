// Tiers of every rated build and the best build of each class. Research and method: average of published tier lists for 1.0 or later.
// No tier without a list behind it. Popularity never moves a tier.
export const TIERS = ['S', 'A', 'B', 'C', 'D'] as const;
export type Tier = (typeof TIERS)[number];

/** A published tier list. Builds name the ones that rate them by key. */
export type TierList = { name: string; date: string; url: string };
export const LISTS: Record<string, TierList> = {};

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
export const RANKED: Ranked[] = [];

export type ClassPick = {
  classId: string;
  /** Ids of RANKED. */
  best: string;
  why: string;
  lists: string[];
  runnersUp: { id: string; why: string; wins: 'levelling' | 'bosses' | 'low budget' }[];
  /** Set when our own guide is not the best build of the class. */
  notOurs?: string;
};
export const CLASS_PICKS: ClassPick[] = [];

export const TIER_NOTE = 'Average of the tier lists for 1.0. Lists are opinions, not damage tests. How many people play a build never moves its tier.';

export const rankedById = (id: string) => RANKED.find((r) => r.id === id);
export const pickOf = (classId: string) => CLASS_PICKS.find((p) => p.classId === classId);
/** Rated builds of a class, best tier first. */
export const rankedOf = (classId: string) => RANKED.filter((r) => r.classId === classId)
  .sort((a, b) => (a.tier ? TIERS.indexOf(a.tier) : TIERS.length) - (b.tier ? TIERS.indexOf(b.tier) : TIERS.length));
