// Tells you what a new level brings. Quiet when it brings nothing.
import { levelNews } from '@/lib/guide';
import { tabHref } from '@/lib/tabs';
import type { Build, BuildSummary, PathData } from '@/lib/types';
import { toast } from './toast';

/** A big jump, such as typing in your level for the first time, says nothing: the page itself changes. */
const STEP = 3;

export async function announceLevel(build: BuildSummary | Build, from: number, to: number, path?: PathData) {
  if (to <= from || to - from > STEP) return;
  // Outside a guide only the build's name is loaded, so fetch the rest now. Without it there is just no message.
  const full = 'stages' in build ? build : await import('@/data/builds').then(({ BUILDS }) => BUILDS.find((b) => b.id === build.id), () => undefined);
  const news = full ? levelNews(full, from, to, path) : [];
  if (news.length) toast({ title: `Level ${to}`, text: news.join('. '), link: ['Show me', tabHref(build.slug, 'now')] });
}
