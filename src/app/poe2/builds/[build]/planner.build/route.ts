// The guide as a file for the game's own Build Planner. Made once, when the site is built.
import { readFile } from 'node:fs/promises';
import { BUILDS, buildBySlug } from '@/data/builds';
import { plannerFile } from '@/lib/planner';
import { AUTHOR, SITE_URL } from '@/lib/site';
import { tabHref } from '@/lib/tabs';
import type { PathData } from '@/lib/types';

export const dynamic = 'force-static';
export const dynamicParams = false;
export const generateStaticParams = () => BUILDS.map((b) => ({ build: b.slug }));

export async function GET(_: Request, { params }: { params: Promise<{ build: string }> }) {
  const build = buildBySlug((await params).build)!;
  const path = JSON.parse(await readFile(`${process.cwd()}/src/data/paths/${build.id}.json`, 'utf8')) as PathData;
  const file = plannerFile(build, path, SITE_URL + tabHref(build.slug, 'now'), AUTHOR.name);
  return new Response(JSON.stringify(file), {
    headers: { 'Content-Type': 'application/octet-stream', 'Content-Disposition': `attachment; filename="${build.slug}.build"`, 'X-Robots-Tag': 'noindex' },
  });
}
