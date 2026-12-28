import Link from 'next/link';
import { BuildLink } from '@/components/build-card';
import { Continue } from '@/components/continue';
import { Emblem } from '@/components/emblem';
import { SiteLd } from '@/components/json-ld';
import { TierBoard } from '@/components/rankings';
import { BUILD_SUMMARIES, BUILDS } from '@/data/builds';
import { CLASS_STYLE, CLASSES, STYLE_SOURCE } from '@/data/classes';

export const metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return (
    <main className="wrap">
      <SiteLd />
      <header className="intro">
        <h1>What to do next in Path of Exile 2</h1>
        <p className="muted">Pick a build, set your level, follow the steps.</p>
      </header>
      <Continue builds={BUILD_SUMMARIES} />
      <TierBoard />
      <h2 className="section" id="classes">Choose your class</h2>
      <div className="class-select">
        {CLASSES.map((c) => (
          <article className="card class-panel" key={c.id}>
            <Emblem cls={c.id} size={104} />
            <div>
              <h3><Link href={`/classes/${c.id}`}>{c.name}</Link></h3>
              <p className="muted">{CLASS_STYLE[c.id]}</p>
              <ul>{BUILDS.filter((b) => b.classId === c.id).map((b) => <li key={b.id}><BuildLink build={b} /></li>)}</ul>
            </div>
          </article>
        ))}
      </div>
      <p className="muted small">Play styles from <a href={STYLE_SOURCE}>games.gg</a>. Ascendancies from Path of Building data.</p>
    </main>
  );
}
