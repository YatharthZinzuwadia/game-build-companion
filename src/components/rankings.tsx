// Tier board and class verdicts. Everything here comes from src/data/rankings.ts and stays hidden while that has no entry.
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { BUILD_SUMMARIES } from '@/data/builds';
import { classById } from '@/data/classes';
import { LISTS, pickOf, RANKED, rankedById, rankedOf, TIER_NOTE, TIERS, type Ranked } from '@/data/rankings';
import { tabHref } from '@/lib/tabs';
import { Emblem } from './emblem';

const ascendancyOf = ({ classId, ascendancyId }: Ranked) => classById(classId)?.ascendancies.find((a) => a.id === ascendancyId)?.name ?? '';
const guideOf = ({ guide }: Ranked) => BUILD_SUMMARIES.find((b) => b.id === guide);
/** Our guide when there is one, else the class page. */
const hrefOf = (build: Ranked) => (guideOf(build) ? tabHref(guideOf(build)!.slug, 'now') : `/classes/${build.classId}`);
const PHASE = { leveling: 'league start only', endgame: 'maps and bosses' };

/** Letter in a gem-shaped plate. */
export const TierMark = ({ tier }: { tier: Ranked['tier'] }) => <span className={`tier-mark tier-${tier ?? 'none'}`}><b>{tier ?? '–'}</b></span>;

/** The lists a claim rests on. */
function ListLinks({ keys }: { keys: string[] }) {
  return <p className="muted small">Lists: {keys.map((key, i) => <span key={key}>{i > 0 && ' · '}<a href={LISTS[key].url} target="_blank" rel="noopener">{LISTS[key].name}, {LISTS[key].date}</a></span>)}</p>;
}

/** Every rated build in rows from S to D. */
export function TierBoard() {
  if (!RANKED.length) return null;
  return (
    <section>
      <h2 className="section" id="tiers">Tier list</h2>
      <div className="tiers">
        {TIERS.map((tier) => {
          const builds = RANKED.filter((r) => r.tier === tier);
          return builds.length > 0 && (
            <div className="tier-row" key={tier}>
              <h3><span className="sr-only">Tier </span><TierMark tier={tier} /></h3>
              <ul>
                {builds.map((r) => (
                  <li key={r.id}>
                    <Link href={hrefOf(r)}>
                      <Emblem cls={r.classId} size={42} />
                      <span><b>{r.name}</b><span className="muted small">{ascendancyOf(r)}{r.phase === 'leveling' && ', league start'}</span></span>
                      {r.guide && <span className="badge new">Guide</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      <p className="muted small">{TIER_NOTE}</p>
      <ListLinks keys={[...new Set(RANKED.flatMap(({ lists }) => lists))]} />
    </section>
  );
}

/** The best build of one class, then what wins in other situations, then the rest of the rated builds. `own` = the guide being read. */
export function ClassVerdict({ classId, own }: { classId: string; own?: string }) {
  const pick = pickOf(classId);
  const best = pick && rankedById(pick.best);
  if (!pick || !best) return null;
  const cls = classById(classId)!.name;
  const rest = rankedOf(classId).filter(({ id }) => id !== best.id && !pick.runnersUp.some((r) => r.id === id));
  const guide = guideOf(best);
  return (
    <section className="card hot verdict wide" style={guide && { '--accent': guide.color } as CSSProperties}>
      <header><h2>Best {cls} build</h2><span className="muted">patch 1.0.1</span></header>
      <div className="winner">
        <TierMark tier={best.tier} />
        <div>
          <p className="winner-name">{best.name}</p>
          <p className="muted">{ascendancyOf(best)} · {PHASE[best.phase]}{best.difficulty && ` · ${best.difficulty}`}</p>
          <p>{pick.why}</p>
          {guide ? guide.id !== own && <p><Link href={tabHref(guide.slug, 'now')}>Open the {guide.name} guide</Link></p> : null}
          {pick.notOurs && <p className="note">{pick.notOurs}</p>}
        </div>
      </div>
      {pick.runnersUp.length > 0 && (
        <ul className="runners">
          {pick.runnersUp.map(({ id, why, wins }) => {
            const build = rankedById(id)!;
            return (
              <li key={id}>
                <TierMark tier={build.tier} />
                <div><span className="wins">Best for {wins}</span><b>{guideOf(build) && guideOf(build)!.id !== own ? <Link href={hrefOf(build)}>{build.name}</Link> : build.name}</b> <span className="muted small">{ascendancyOf(build)}</span><p>{why}</p></div>
              </li>
            );
          })}
        </ul>
      )}
      {rest.length > 0 && <p className="muted">Also rated: {rest.map((r) => `${r.name} (${r.tier ?? 'no tier'})`).join(', ')}.</p>}
      <p className="muted small">{TIER_NOTE}</p>
      <ListLinks keys={[...new Set([...best.lists, ...pick.lists])]} />
    </section>
  );
}
