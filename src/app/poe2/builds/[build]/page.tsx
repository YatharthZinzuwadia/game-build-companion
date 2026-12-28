import type { Metadata } from 'next';
import { GuideLd } from '@/components/json-ld';
import { NowTab } from '@/components/tabs/now';
import { BUILDS, buildBySlug } from '@/data/builds';
import { buildMetadata } from '@/lib/build-metadata';
import { tabHref } from '@/lib/tabs';

export const dynamicParams = false;
export const generateStaticParams = () => BUILDS.map((b) => ({ build: b.slug }));
export const generateMetadata = async ({ params }: PageProps<'/poe2/builds/[build]'>): Promise<Metadata> => buildMetadata((await params).build, 'now');

export default async function BuildPage({ params }: PageProps<'/poe2/builds/[build]'>) {
  const build = buildBySlug((await params).build)!;
  const { title, description } = buildMetadata(build.slug, 'now');
  return <><GuideLd headline={title as string} description={description!} path={tabHref(build.slug, 'now')} /><NowTab /></>;
}
