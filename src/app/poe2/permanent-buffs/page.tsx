import type { Metadata } from 'next';
import { Buffs } from '@/components/buffs';
import { BUILD_SUMMARIES } from '@/data/builds';
import { PATCH } from '@/lib/site';
import { ROUTES } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'PoE2 permanent buffs: all campaign rewards',
  description: `Every permanent upgrade in the Path of Exile 2 campaign (${PATCH}): weapon set points, Spirit, resistances, life and ascendancy points, with the area and the steps.`,
  alternates: { canonical: ROUTES.permanentBuffs },
};

export default function BuffsPage() {
  return (
    <main className="wrap progress-dependent">
      <header className="intro">
        <h1>Permanent buffs</h1>
        <p className="muted">Every reward that makes your character stronger for good. Finished the campaign? Go through this list once.</p>
      </header>
      <Buffs builds={BUILD_SUMMARIES} />
    </main>
  );
}
