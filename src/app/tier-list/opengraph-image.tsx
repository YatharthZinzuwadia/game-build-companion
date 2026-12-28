import { SHARE_SIZE, shareImage } from '@/lib/share-image';

export const alt = 'Path of Exile 2 build tier list';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ title: 'Build tier list', sub: 'The best builds of every class, ranked' });
}
