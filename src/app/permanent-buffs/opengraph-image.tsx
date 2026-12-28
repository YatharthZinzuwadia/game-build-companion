import { SHARE_SIZE, shareImage } from '@/lib/share-image';

export const alt = 'Path of Exile 2 permanent buffs';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ title: 'Permanent buffs', sub: 'Every campaign reward that lasts for good' });
}
