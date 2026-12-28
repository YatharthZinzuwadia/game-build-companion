import type { Metadata } from 'next';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import Link from 'next/link';
import { OrderList } from '@/components/farming';
import { JewelJobs } from '@/components/jewels';
import { Named, PreviewHint } from '@/components/preview';
import { HowTo, SourceLine } from '@/components/ui';
import { BUILD_SUMMARIES } from '@/data/builds';
import { CRAFTS, JEWEL_BASIS, JEWEL_NEVER, JEWEL_NOTE, jewelOrders, JEWELS, LOST, NAMESAKES, PLACES, SPARE_ORDERS } from '@/data/crafting';
import tree from '@/data/tree.json';
import { joined, socketLevels } from '@/lib/passives';
import { tabHref } from '@/lib/tabs';
import type { PathData, TreeData } from '@/lib/types';
import { ROUTES } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'PoE2 crafting guide: what to keep, sell and craft',
  description: 'What to do with spare gear and jewels in Path of Exile 2, and how to craft your weapon at every level, step by step.',
  alternates: { canonical: ROUTES.crafting },
};

/** Read while building the page, so that visitors don't download the paths. */
const socketsOf = (id: string) => socketLevels(tree as unknown as TreeData, JSON.parse(readFileSync(join(process.cwd(), 'src/data/paths', `${id}.json`), 'utf8')) as PathData);

export default function CraftingPage() {
  return (
    <main className="wrap">
      <header className="intro">
        <h1>Crafting and spare items</h1>
        <p className="muted">What to do with what you find. <PreviewHint /></p>
      </header>
      <div className="nearby">{[['spare', 'Spare items'], ['places', 'Benches and vendors'], ['weapon', 'Your weapon'], ['jewels', 'Jewels']].map(([id, name]) => <Link key={id} href={`#${id}`}>{name}</Link>)}</div>
      <section className="zone" id="spare">
        <div className="card">
          <header><h2>Spare item? Do this</h2></header>
          <p className="muted">Follow the first line that fits. Have The Hooded One identify everything first, for free.</p>
          <OrderList rows={SPARE_ORDERS} />
        </div>
      </section>
      <section className="zone" id="places">
        <div className="card">
          <header><h2>Benches and vendors</h2></header>
          <dl className="advice">
            {PLACES.map(({ name, gives, lost, steps, sources }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd><b className="act">You get </b><Named currency>{gives}</Named> <b className="act">You lose </b>{lost}<HowTo steps={steps} /><SourceLine sources={sources} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="zone" id="weapon">
        <div className="card">
          <header><h2>Craft your weapon</h2></header>
          <p className="muted">To use an orb, right-click it, then left-click the item. The base for your level is on your build’s Loot tab.</p>
          <dl className="advice">
            {CRAFTS.map(({ name, steps, own, sources }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>
                  <HowTo steps={steps} />
                  {BUILD_SUMMARIES.filter((b) => own?.[b.id]).map((b) => <div key={b.id}>{b.cls}, {b.name}<HowTo steps={own![b.id]} /></div>)}
                  <SourceLine sources={sources} />
                </dd>
              </div>
            ))}
          </dl>
          <h3 className="after">This can’t be undone</h3>
          <OrderList rows={LOST} />
        </div>
      </section>
      <section className="zone" id="jewels">
        <div className="card"><header><h2>Ruby, Emerald, Sapphire: read the name</h2></header><OrderList rows={NAMESAKES} /></div>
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
              const { wants } = JEWELS[b.id];
              const sockets = socketsOf(b.id);
              return (
                <div key={b.id}>
                  <dt><Link href={tabHref(b.slug, 'loot')}>{b.cls}, {b.name}</Link></dt>
                  <dd><b className="act">Keep {sockets.length} </b>{wants.map(({ colour, lines }) => `${sockets.length > 1 && wants.length === 1 ? `${colour}s`.replace('ys', 'ies') : colour} ${lines.length > 1 ? 'with one of these' : 'with this'}: ${lines.join('; ')}.`).join(' ')} <span className="muted">{sockets.length > 1 ? 'Sockets open' : 'Its socket opens'} at level {joined(sockets)}.</span></dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>
    </main>
  );
}
