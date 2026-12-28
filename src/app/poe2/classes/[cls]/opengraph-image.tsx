import { CLASSES, classById } from '@/data/classes';
import { SHARE_SIZE, shareImage } from '@/lib/share-image';

export const alt = 'Path of Exile 2 class guide';
export const size = SHARE_SIZE;
export const contentType = 'image/png';
export const dynamicParams = false;
export const generateStaticParams = () => CLASSES.map((c) => ({ cls: c.id }));

export default async function Image({ params }: { params: PageProps<'/poe2/classes/[cls]'>['params'] }) {
  const c = classById((await params).cls)!;
  return shareImage({ label: 'Path of Exile 2 · Class', title: c.name, sub: c.ascendancies.map((a) => a.name).join(' · '), cls: c.id });
}
