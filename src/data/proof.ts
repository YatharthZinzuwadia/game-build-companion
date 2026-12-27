// How to tell in the game whether something is done: where to look, and what it shows when you have it and when you don't.
// Every entry needs a source for game version 1.0 or later. No source? Leave it out, or say so in `unsure`.
import type { Proof } from '../lib/types.ts';

/** One way of checking that fits several things, with the ids it covers. */
const SHARED: { ids: string[]; proof: Proof }[] = [];

/** By saved id: checklist items, free gems, activities and bosses. An entry here wins over a shared one. The four Ascendancies are asc1 to asc4. */
export const PROOF: Record<string, Proof> = {
  ...Object.fromEntries(SHARED.flatMap(({ ids, proof }) => ids.map((id) => [id, proof]))),
};
