import { SHARE_SIZE, shareImage } from '@/lib/share-image';

export const alt = 'Path of Exile 2 campaign checklist';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ title: 'Campaign checklist', sub: 'Every permanent reward, act by act' });
}
