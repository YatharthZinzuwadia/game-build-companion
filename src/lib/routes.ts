// Every address of the site starts here, so that a page or a whole game can move by changing one line.
// Folders under src/app/ must match. When an address changes, add the old one to the redirects in next.config.mjs.

/** All Path of Exile 2 pages live under this. The home page stays at "/" while this is the only game. */
const POE2 = '/poe2';

export const ROUTES = {
  campaign: `${POE2}/campaign`,
  areas: `${POE2}/areas`,
  builds: `${POE2}/builds`,
  classes: `${POE2}/classes`,
  farming: `${POE2}/farming`,
  crafting: `${POE2}/crafting`,
  tierList: `${POE2}/tier-list`,
  permanentBuffs: `${POE2}/permanent-buffs`,
  vendorSearch: `${POE2}/vendor-search`,
  progress: `${POE2}/progress`,
} as const;

/** Page of a class, or of one of its ascendancies. */
export const classHref = (cls: string, ascendancy?: string) => [ROUTES.classes, cls, ascendancy].filter(Boolean).join('/');
