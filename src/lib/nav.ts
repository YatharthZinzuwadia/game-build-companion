import { ROUTES } from './routes.ts';

/** Games in the picker next to the site name. A game without an address is not here yet. */
export const GAMES: { name: string; href?: string }[] = [{ name: 'Path of Exile 2', href: '/' }, { name: 'Warframe' }, { name: 'Where Winds Meet' }];

/** Pages in the site menu: address, short name, and what it is for. */
// Later, other games: give each game its own list here and its own part in routes.ts. For now the site is Path of Exile 2 only.
export const PAGES: [href: string, label: string, about: string][] = [
  ['/', 'Builds', 'Every class and its best build'],
  [ROUTES.tierList, 'Tier list', 'Every rated build, best first'],
  [ROUTES.campaign, 'Campaign', 'Every permanent reward, in order'],
  [ROUTES.areas, 'Areas', 'Secrets, bosses and tick lists'],
  [ROUTES.permanentBuffs, 'Buffs', 'Everything that makes you stronger for good'],
  [ROUTES.farming, 'Farming', 'The best place for each thing'],
  [ROUTES.crafting, 'Crafting', 'Spare items, weapons and jewels'],
  [ROUTES.vendorSearch, 'Vendor search', 'Texts that find good items in shops'],
  [ROUTES.progress, 'Progress', 'Your characters and backups'],
];
/** Whether a page of the menu is the one being read. Class and build pages belong to Builds. */
export const isHere = (href: string, path: string) => (href === '/' ? path === '/' || path.startsWith(`${ROUTES.classes}/`) || path.startsWith(`${ROUTES.builds}/`) : path === href || path.startsWith(`${href}/`));
