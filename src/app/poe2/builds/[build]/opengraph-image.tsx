import { BUILDS, buildBySlug } from '@/data/builds';
import { SHARE_SIZE, shareImage } from '@/lib/share-image';

export const alt = 'Path of Exile 2 build guide';
export const size = SHARE_SIZE;
export const contentType = 'image/png';
export const dynamicParams = false;
export const generateStaticParams = () => BUILDS.map((b) => ({ build: b.slug }));

export default async function Image({ params }: { params: PageProps<'/poe2/builds/[build]'>['params'] }) {
  const build = buildBySlug((await params).build)!;
  return shareImage({ label: `Path of Exile 2 · ${build.cls} build guide`, title: `${build.name} ${build.ascendancy}`, sub: 'Tree, gems, gear and bosses from level 1 to 100', color: build.color, cls: build.classId });
}
