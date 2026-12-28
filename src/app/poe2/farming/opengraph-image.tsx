import { SHARE_SIZE, shareImage } from '@/lib/share-image';

export const alt = 'Path of Exile 2 farming guide';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ title: 'Best farming in every act', sub: 'Levels, uncut gems, gold, orbs and gear' });
}
