import { SHARE_SIZE, shareImage } from '@/lib/share-image';

export const alt = 'Path of Exile 2 guides, step by step';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ title: 'What to do next', sub: 'Build guides, campaign checklist and area guides, step by step' });
}
