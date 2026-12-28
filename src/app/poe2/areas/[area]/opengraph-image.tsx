import { ACTS } from '@/data/campaign';
import { AREA_LIST, areaBySlug, areaHref } from '@/lib/areas';
import { SHARE_SIZE, shareImage } from '@/lib/share-image';

export const alt = 'Path of Exile 2 area guide';
export const size = SHARE_SIZE;
export const contentType = 'image/png';
export const dynamicParams = false;
export const generateStaticParams = () => AREA_LIST.map(({ name }) => ({ area: areaHref(name).split('/').pop()! }));

export default async function Image({ params }: { params: PageProps<'/poe2/areas/[area]'>['params'] }) {
  const area = areaBySlug((await params).area)!;
  const act = ACTS.find(({ id }) => id === area.act)!.name;
  return shareImage({ label: `Path of Exile 2 · ${act}`, title: area.name, sub: area.level === 0 ? 'Town' : area.level ? `Level ${area.level} · everything to do` : 'Everything to do' });
}
