import type { MetadataRoute } from 'next';
import { BUILDS } from '@/data/builds';
import { ACTS } from '@/data/campaign';
import { CLASSES } from '@/data/classes';
import { actHref } from '@/lib/acts';
import { AREA_LIST, areaHref } from '@/lib/areas';
import { canonicalTab } from '@/lib/build-metadata';
import { SITE_URL } from '@/lib/site';
import { TABS, tabHref } from '@/lib/tabs';
import { classHref, ROUTES } from '@/lib/routes';

// No dates: Google only trusts them when they match real changes, and one shared date would not.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/', ROUTES.campaign, ROUTES.farming, ROUTES.crafting, ROUTES.areas, ROUTES.tierList, ROUTES.permanentBuffs, ROUTES.vendorSearch,
    ...AREA_LIST.map((a) => areaHref(a.name)),
    ...ACTS.map((act) => actHref(act.id)),
    // A build's Campaign tab names /campaign as its main page, so it isn't listed.
    ...BUILDS.flatMap((b) => TABS.filter((t) => canonicalTab(b.slug, t.id) === tabHref(b.slug, t.id)).map((t) => tabHref(b.slug, t.id))),
    ...CLASSES.flatMap((c) => [classHref(c.id), ...c.ascendancies.map((a) => classHref(c.id, a.id))]),
  ];
  return paths.map((path) => ({ url: SITE_URL + path }));
}
