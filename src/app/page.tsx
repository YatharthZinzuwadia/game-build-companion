import Link from 'next/link';
import { BuildLink } from '@/components/build-card';
import { Continue } from '@/components/continue';
import { Emblem } from '@/components/emblem';
import { SiteLd } from '@/components/json-ld';
import { TierMark, TopBuilds } from '@/components/rankings';
import { BUILD_SUMMARIES, BUILDS } from '@/data/builds';
import { CLASS_TIER, pickOf, rankedById, TIERS } from '@/data/rankings';
import { CLASS_STYLE, CLASSES, STYLE_SOURCE } from '@/data/classes';

export const metadata = { alternates: { canonical: '/' } };

/** Best class first. A class is as good as its best build. */
const ranked = [...CLASSES].sort((a, b) => TIERS.indexOf(CLASS_TIER[a.id]) - TIERS.indexOf(CLASS_TIER[b.id]) || a.name.localeCompare(b.name));

/** Says so when the best rated build of a class is one without a guide here. */
function BestElsewhere({ cls }: { cls: string }) {
  const best = rankedById(pickOf(cls)!.best)!;
  return best.guide ? null : <p>Best rated: <b>{best.name}</b>. No guide for it yet.</p>;
}

export default function Home() {
  return (
    <main className="wrap">
      <SiteLd />
      <header className="intro">
        <h1>What to do next in Path of Exile 2</h1>
        <p className="muted">Pick a build, set your level, follow the steps.</p>
      </header>
      <Continue builds={BUILD_SUMMARIES} />
      <TopBuilds />
      <h2 className="section" id="classes">Choose your class</h2>
      <div className="class-select">
        {ranked.map((c) => (
          <article className="card class-panel" key={c.id}>
            <Emblem cls={c.id} size={104} />
            <div>
              <div className="class-name"><h3><Link href={`/classes/${c.id}`}>{c.name}</Link></h3><TierMark tier={CLASS_TIER[c.id]} /></div>
              <p className="muted">{CLASS_STYLE[c.id]}</p>
              <BestElsewhere cls={c.id} />
              <ul>{BUILDS.filter((b) => b.classId === c.id).map((b) => <li key={b.id}><BuildLink build={b} /></li>)}</ul>
            </div>
          </article>
        ))}
      </div>
      <p className="muted small">Play styles from <a href={STYLE_SOURCE}>games.gg</a>. Ascendancies from Path of Building data.</p>
    </main>
  );
}
