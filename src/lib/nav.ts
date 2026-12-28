/** Games in the picker next to the site name. A game without an address is not here yet. */
export const GAMES: { name: string; href?: string }[] = [{ name: 'Path of Exile 2', href: '/' }, { name: 'Warframe' }, { name: 'Where Winds Meet' }];

/** Pages in the site menu: address, short name, and what it is for. */
// Later, other games: give each game its own list here and put its pages under /<game>/. For now the site is Path of Exile 2 only.
export const PAGES: [href: string, label: string, about: string][] = [
  ['/', 'Builds', 'Every class and its best build'],
  ['/tier-list', 'Tier list', 'Every rated build, best first'],
  ['/campaign', 'Campaign', 'Every permanent reward, in order'],
  ['/areas', 'Areas', 'Secrets, bosses and tick lists'],
  ['/permanent-buffs', 'Buffs', 'Everything that makes you stronger for good'],
  ['/farming', 'Farming', 'The best place for each thing'],
  ['/crafting', 'Crafting', 'Spare items, weapons and jewels'],
  ['/vendor-search', 'Vendor search', 'Texts that find good items in shops'],
  ['/progress', 'Progress', 'Your characters and backups'],
];
/** Whether a page of the menu is the one being read. Class and build pages belong to Builds. */
export const isHere = (href: string, path: string) => (href === '/' ? path === '/' || /^\/(classes|builds)\b/.test(path) : path === href || path.startsWith(`${href}/`));
