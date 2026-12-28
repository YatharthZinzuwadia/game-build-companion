import { ACT_SLUGS, actBySlug } from '@/lib/acts';
import { SHARE_SIZE, shareImage } from '@/lib/share-image';

export const alt = 'Path of Exile 2 act checklist';
export const size = SHARE_SIZE;
export const contentType = 'image/png';
export const dynamicParams = false;
export const generateStaticParams = () => ACT_SLUGS.map((act) => ({ act }));

export default async function Image({ params }: { params: PageProps<'/poe2/campaign/[act]'>['params'] }) {
  const act = actBySlug((await params).act)!;
  return shareImage({ title: `${act.id === 'maps' ? 'Endgame' : act.name} checklist`, sub: `Level ${act.lv[0]} to ${act.lv[1]} · Boss: ${act.boss}` });
}
