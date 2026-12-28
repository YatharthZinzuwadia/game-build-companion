import type { Metadata } from 'next';
import { TierBoard } from '@/components/rankings';
import { PATCH } from '@/lib/site';
import { ROUTES } from '@/lib/routes';

export const metadata: Metadata = {
  title: `PoE2 tier list ${PATCH}: best builds ranked`,
  description: `Path of Exile 2 builds for every class ranked from S to C in patch ${PATCH}, averaged from the published 1.0 tier lists.`,
  alternates: { canonical: ROUTES.tierList },
};

export default function TierListPage() {
  return (
    <main className="wrap">
      <header className="intro">
        <h1>Build tier list</h1>
        <p className="muted">Patch {PATCH}. A green Guide mark means there is a step-by-step guide here. The others open their class page.</p>
      </header>
      <TierBoard />
    </main>
  );
}
