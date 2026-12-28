import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { OpenActs } from '@/components/acts';
import { Crumbs } from '@/components/crumbs';
import { BUILD_SUMMARIES } from '@/data/builds';
import { ACTS } from '@/data/campaign';
import { ACT_SLUGS, actBySlug, actHref } from '@/lib/acts';
import { activitiesOf, AREA_LIST, areaHref } from '@/lib/areas';
import { BOSS_TIPS } from '@/lib/bosses';
import { actText } from '@/lib/seo';
import { ROUTES } from '@/lib/routes';

type Props = PageProps<'/poe2/campaign/[act]'>;

export const dynamicParams = false;
export const generateStaticParams = () => ACT_SLUGS.map((act) => ({ act }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const act = actBySlug((await params).act);
  return act ? { ...actText(act), alternates: { canonical: actHref(act.id) } } : {};
}

/** One act: its part of the campaign checklist, then what is in each of its areas. */
export default async function ActPage({ params }: Props) {
  const act = actBySlug((await params).act);
  if (!act) notFound();
  const at = ACTS.indexOf(act);
  const before = ACTS[at - 1];
  const next = ACTS[at + 1];
  const areas = AREA_LIST.filter((area) => area.act === act.id);
  return (
    <main className="wrap">
      <Crumbs trail={[[ROUTES.campaign, 'Campaign']]} here={act.name} />
      <header className="intro">
        <h1>{act.id === 'maps' ? 'Endgame' : act.name} checklist</h1>
        <p className="muted">For any class: the route, every permanent reward and what is in each area.</p>
      </header>
      <div className="progress-dependent"><OpenActs only={act.id} builds={BUILD_SUMMARIES} tips={BOSS_TIPS} /></div>
      {areas.length > 0 && (
        <section className="zone">
          <h2>What is in each area</h2>
          <ul className="area-list">
            {areas.map(({ name, side }) => {
              const things = [...new Set(activitiesOf(name).map((item) => item.name))];
              return <li key={name} className={side ? 'side' : undefined}><Link href={areaHref(name)}><span><b>{name}</b><br /><span className="muted small">{things.join(' · ') || 'Nothing to tick'}</span></span></Link></li>;
            })}
          </ul>
        </section>
      )}
      <div className="nearby section">
        {before && <Link href={actHref(before.id)}>← {before.name}</Link>}
        <Link href={ROUTES.campaign}>All acts</Link>
        {next && <Link href={actHref(next.id)}>{next.name} →</Link>}
      </div>
    </main>
  );
}
