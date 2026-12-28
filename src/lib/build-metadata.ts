import type { Metadata } from 'next';
import { buildBySlug, buildTitle } from '../data/builds/index.ts';
import { PATCH } from './site.ts';
import { TABS, tabHref } from './tabs.ts';
import { ROUTES } from './routes.ts';

/** The Campaign tab is nearly the same text for every build, so search engines are sent to the general checklist. */
export const canonicalTab = (slug: string, tabId: string) => (tabId === 'campaign' ? ROUTES.campaign : tabHref(slug, tabId));

/** Title, description and canonical address of one build tab. */
export function buildMetadata(slug: string, tabId: string): Metadata {
  const build = buildBySlug(slug);
  const tab = TABS.find((t) => t.id === tabId);
  if (!build || !tab) return {};
  const now = tab.id === 'now';
  return {
    title: now ? `${buildTitle(build)}: PoE2 ${build.cls} build guide` : `${buildTitle(build)}: ${tab.title}`,
    description: `Path of Exile 2 ${build.cls} guide for ${buildTitle(build)}, patch ${PATCH}: ${now ? 'passive tree, gems, gear and boss fights' : tab.title}, step by step from level 1 to 100.`,
    alternates: { canonical: canonicalTab(build.slug, tab.id) },
  };
}
