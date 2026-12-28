import type { Build, BuildSummary } from '../../lib/types.ts';
import { duel } from './duel.ts';
import { monk } from './monk.ts';
import { monkBlades } from './monk-wb.ts';
import { druid } from './druid.ts';
import { ranger } from './ranger.ts';
import { mercenary } from './mercenary.ts';
import { shadow } from './shadow.ts';
import { huntress } from './huntress.ts';
import { sorceress } from './sorceress.ts';
import { witch } from './witch.ts';
import { warrior } from './warrior.ts';

/** Every build guide, in display order. Add new ones here. */
export const BUILDS: Build[] = [duel, monk, monkBlades, druid, ranger, mercenary, shadow, warrior, witch, sorceress, huntress];

export const BUILD_SUMMARIES: BuildSummary[] = BUILDS.map(({ id, slug, name, cls, classId, ascendancy, color }) => ({ id, slug, name, cls, classId, ascendancy, color }));
export const buildBySlug = (slug: string) => BUILDS.find((b) => b.slug === slug);
export const buildTitle = (b: BuildSummary) => `${b.name} ${b.ascendancy}`;
