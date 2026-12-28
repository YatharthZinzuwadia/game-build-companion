import type { Metadata } from 'next';
import { OpenActs } from '@/components/acts';
import { BUILD_SUMMARIES } from '@/data/builds';
import { BOSS_TIPS } from '@/lib/bosses';
import { ROUTES } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'PoE2 campaign checklist: Act 1 to maps, step by step',
  description: 'Every permanent reward in the Path of Exile 2 campaign: weapon set points, Spirit, resistances and ascendancy trials, act by act.',
  alternates: { canonical: ROUTES.campaign },
};

export default function CampaignPage() {
  return (
    <main className="wrap progress-dependent">
      <header className="intro">
        <h1>Campaign checklist</h1>
        <p className="muted">For any class. Ticks go to the character in the bar above, the same as in its guide.</p>
      </header>
      <OpenActs builds={BUILD_SUMMARIES} tips={BOSS_TIPS} />
    </main>
  );
}
