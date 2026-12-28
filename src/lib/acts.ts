// Addresses of the act pages: act3 is at /campaign/act-3, maps at /campaign/maps.
import { ACTS } from '../data/campaign.ts';
import type { Act, ActId } from './types.ts';
import { ROUTES } from './routes.ts';

const slug = (id: ActId) => id.replace(/(\d)/, '-$1');
export const actHref = (id: ActId) => `${ROUTES.campaign}/${slug(id)}`;
export const actBySlug = (text: string): Act | undefined => ACTS.find(({ id }) => slug(id) === text);
export const ACT_SLUGS = ACTS.map(({ id }) => slug(id));
