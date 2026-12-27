// The Found it tab: one list per build, by build id. Every kind in items.json needs an answer (npm run check).
import type { ItemPlan } from '../../lib/types.ts';
import { DRUID } from './druid.ts';
import { DUEL } from './duel.ts';
import { MERCENARY } from './mercenary.ts';
import { MONK } from './monk.ts';
import { MONK_BLADES } from './monk-wb.ts';
import { RANGER } from './ranger.ts';
import { SHADOW } from './shadow.ts';
import { HUNTRESS } from './huntress.ts';
import { SORCERESS } from './sorceress.ts';
import { WITCH } from './witch.ts';
import { WARRIOR } from './warrior.ts';

export const ITEM_PLANS: Record<string, ItemPlan[]> = { duel: DUEL, monk: MONK, 'monk-wb': MONK_BLADES, druid: DRUID, ranger: RANGER, mercenary: MERCENARY, shadow: SHADOW, warrior: WARRIOR, witch: WITCH, sorceress: SORCERESS, huntress: HUNTRESS };
