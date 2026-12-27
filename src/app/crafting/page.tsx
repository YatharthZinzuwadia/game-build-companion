import type { Metadata } from 'next';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import Link from 'next/link';
import { OrderList } from '@/components/farming';
import { JewelJobs } from '@/components/jewels';
import { PreviewHint } from '@/components/preview';
import { BUILD_SUMMARIES } from '@/data/builds';
import { JEWEL_BASIS, JEWEL_NEVER, JEWEL_NOTE, jewelOrders, JEWELS, NAMESAKES } from '@/data/crafting';
import tree from '@/data/tree.json';
import { joined, socketLevels } from '@/lib/passives';
import { tabHref } from '@/lib/tabs';
import type { PathData, TreeData } from '@/lib/types';

export const metadata: Metadata = {
  title: 'Jewels and crafting',
  description: 'What to do with every Ruby, Emerald and Sapphire you find in Path of Exile 2: which to keep, reforge, disenchant or sell, step by step.',
  alternates: { canonical: '/crafting' },
};

/** Read while building the page, so that visitors don't download the paths. */
const socketsOf = (id: string) => socketLevels(tree as unknown as TreeData, JSON.parse(readFileSync(join(process.cwd(), 'src/data/paths', `${id}.json`), 'utf8')) as PathData);

export default function CraftingPage() {
  return (
    <main className="wrap">
      <header className="intro">
        <h1>Jewels and crafting</h1>
        <p className="muted">What to do with what you find. <PreviewHint /></p>
      </header>
      <section className="zone">
        <div className="card"><header><h2>First, read its name</h2></header><OrderList rows={NAMESAKES} /></div>
      </section>
      <section className="zone">
        <div className="card">
          <header><h2>What to do with each jewel</h2></header>
          <p className="muted">Follow the first line that fits. {JEWEL_NOTE}</p>
          <OrderList rows={[...jewelOrders(), ...JEWEL_NEVER]} />
          <JewelJobs />
          <p className="small muted after">{JEWEL_BASIS}</p>
        </div>
      </section>
      <section className="zone">
        <div className="card">
          <header><h2>Which jewels each build wants</h2></header>
          <dl className="advice">
            {BUILD_SUMMARIES.map((b) => {
              const { colour, lines } = JEWELS[b.id];
              const sockets = socketsOf(b.id);
              return (
                <div key={b.id}>
                  <dt><Link href={tabHref(b.slug, 'loot')}>{b.cls}, {b.name}</Link></dt>
                  <dd><b className="act">Keep {sockets.length} </b>{sockets.length > 1 ? `${colour}s`.replace('ys', 'ies') : colour} with one of these: {lines.join('; ')}. <span className="muted">{sockets.length > 1 ? 'Sockets open' : 'Its socket opens'} at level {joined(sockets)}.</span></dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>
    </main>
  );
}
