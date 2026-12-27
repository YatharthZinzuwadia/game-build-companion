// Facts about the site itself.
export const SITE_NAME = 'PoE2 build companion';
export const PATCH = '1.0.1';
export const LEAGUE = 'Conquerors of Wraeclast';
export const CHECKED = '25 Dec 2026';

/** Who made the site, shown in the footer and in the page data search engines read. */
export const AUTHOR = { name: 'Yatharth Zinzuwadia', alias: 'yoKi', url: 'https://github.com/YatharthZinzuwadia' };
export const SOURCE_CODE = 'https://github.com/YatharthZinzuwadia/game-build-companion';

// Public address, used in canonical links and the sitemap. On Vercel the second one follows a new domain by itself.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = process.env.SITE_URL ?? `https://${host ?? 'game-build-companion.vercel.app'}`;
