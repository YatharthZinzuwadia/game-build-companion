'use client';
// Campaign checklist, used by every build and by the pages for any class: one line of areas per act, with the rewards where you pick them up.
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ACTS } from '@/data/campaign';
import { HOW } from '@/data/how';
import { LOOK_SOURCE, ROUTE } from '@/data/where';
import { actHref } from '@/lib/acts';
import { areaHref } from '@/lib/areas';
import { ANY_CHARACTER } from '@/lib/progress';
import { setCheck, useCharacter } from '@/lib/progress-store';
import { filterStops, rewardTone, splitReward, timelineOf, type TimelineStop } from '@/lib/timeline';
import type { Act, ActId, FreeGem } from '@/lib/types';
import { setFilter, useFilters } from '@/lib/view-store';
import { gemName } from '@/lib/where';
import { Named } from './preview';
import { Milestones } from './tabs/now';
import { Check, RewardTotals, SourceLink } from './ui';
import { Directions, TaskLine } from './where';

type Ticks = { checks: Record<string, 1>; toggle: (id: string, on: boolean) => void; /** Shows which quest rewards this build takes. */ buildId?: string };
type ActsProps = Ticks & {
  /** Index of the act to highlight. */
  current?: number;
  milestones?: Record<ActId, string[]>;
  /** Shows a single act, on its own page. */
  only?: ActId;
};

const TIMELINES = Object.fromEntries(ACTS.map(({ id }) => [id, timelineOf(id)])) as Record<ActId, TimelineStop[]>;

export function Acts({ checks, toggle, current, milestones, buildId, only }: ActsProps) {
  const filters = useFilters();
  const seen = useSeen(!only);
  const acts = ACTS.map((act) => ({ act, ...filterStops(TIMELINES[act.id], checks, filters) }));
  return (
    <>
      <div className="run-bar">
        <nav className="act-jumps" aria-label="Acts">
          {acts.map(({ act: { id, name }, done, total }, i) => (
            <Link key={id} href={only ? actHref(id) : `#${id}`} aria-label={`${name}, ${done} of ${total} done`} aria-current={(only ?? seen) === id || undefined} className={i === current ? 'mine' : undefined}>
              <span>{name.startsWith('Act ') ? <><i>Act </i>{name.slice(4)}</> : name}</span>
              <span className="fill"><i style={{ transform: `scaleX(${done / total})` }} /></span>
            </Link>
          ))}
        </nav>
        <RewardTotals checks={checks} buildId={buildId} />
      </div>
      <div className="run-filters">
        <Toggle on={filters.hideDone} set={(on) => setFilter('hideDone', on)}>Hide completed</Toggle>
        <Toggle on={filters.speedrun} set={(on) => setFilter('speedrun', on)}>Speedrun only</Toggle>
        <span className="muted small">{filters.speedrun ? 'Main road and permanent rewards. Optional gems and side areas are hidden.' : 'Missed one? Go back by waypoint.'}</span>
      </div>
      {acts.filter(({ act }) => !only || act.id === only).map(({ act, stops, done, total }) => (
        <section className="act-part" id={act.id} key={act.id}>
          <header>
            <h2>{only ? act.name : <Link href={actHref(act.id)}>{act.name}</Link>}</h2>
            <p className="muted">Level {act.lv[0]} to {act.lv[1]}<br />{act.hub}<br />Boss: {act.boss}</p>
            <p className={done === total ? 'good' : undefined}>{done === total ? 'All done' : `${done} of ${total} done`}</p>
            {milestones && !(filters.hideDone && done === total) && <Milestones lines={milestones[act.id]} />}
          </header>
          <div>
            {stops.length > 0 && <ol className="run">{stops.map((stop) => <StopRow key={(stop.area ?? '') + (stop.tasks[0]?.[0] ?? '')} stop={stop} checks={checks} toggle={toggle} buildId={buildId} />)}</ol>}
            {!stops.length && <p className="muted act-over">{act.name} is complete. Turn off “Hide completed” to see it again.</p>}
            {stops.length > 0 && ROUTE[act.id] && <p className="muted small">Area layouts are random, so go by the landmarks. <SourceLink source={ROUTE[act.id]!.source} /> · <SourceLink source={LOOK_SOURCE} /></p>}
          </div>
        </section>
      ))}
      <p className="muted">Level ranges are approximate. To spend a weapon set point on a node both sets use, allocate it in Set I and again in Set II.</p>
    </>
  );
}

const Toggle = ({ on, set, children }: { on: boolean; set: (on: boolean) => void; children: string }) => <button className="switch" aria-pressed={on} onClick={() => set(!on)}>{children}</button>;

/** The act in the upper part of the window, for the jump links. */
function useSeen(active: boolean) {
  const [seen, setSeen] = useState<string>();
  useEffect(() => {
    if (!active) return;
    const watch = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setSeen(e.target.id)), { rootMargin: '-30% 0px -65%' });
    document.querySelectorAll('.act-part').forEach((el) => watch.observe(el));
    return () => watch.disconnect();
  }, [active]);
  return seen;
}

/** One area: how to get there, its landmark and boss, then what to tick off. */
function StopRow({ stop: { area, side, wp, how, look, level, bosses, tasks, gems }, ...ticks }: Ticks & { stop: TimelineStop }) {
  return (
    <li className={`${side ? 'side' : ''} ${tasks.length ? 'has-reward' : ''}`}>
      <h3>{area ? <Link href={areaHref(area)}>{area}</Link> : 'In your maps'}</h3>{level !== undefined && <span className="muted small"> level {level}{wp && ' · waypoint'}{side && ' · side area'}</span>}
      {how && <p><Named>{how}</Named></p>}
      {look && <p><b>Look for:</b> <Named>{look}</Named></p>}
      {bosses.length > 0 && <p className="muted">Boss: {bosses.join(', ')}</p>}
      {tasks.length + gems.length > 0 && (
        <ul className="todo">
          {tasks.map((task) => <TaskRow key={task[0]} task={task} {...ticks} />)}
          {gems.map((gem) => <GemRow key={gem.id} gem={gem} {...ticks} />)}
        </ul>
      )}
    </li>
  );
}

function TaskRow({ task, checks, toggle, buildId }: Ticks & { task: Act['items'][number] }) {
  const [id, name, text] = task;
  const [reward, note] = splitReward(text);
  return (
    <Check id={id} checks={checks} toggle={toggle} more={<TaskLine id={id} buildId={buildId} checks={checks} here />}>
      <span className="task">{name}{note && <small>{note}</small>}</span><b className={`reward r-${rewardTone(task)}`}>{reward}</b>
    </Check>
  );
}

function GemRow({ gem, checks, toggle }: Ticks & { gem: FreeGem }) {
  // With steps to open, the first part of the text is enough as a name.
  const name = HOW[gem.id] ? gem.text.split(/[.,]/)[0] : gem.text;
  return (
    <Check id={gem.id} checks={checks} toggle={toggle} more={<Directions id={gem.id} where={gem} checks={checks} here />}>
      <span className="task">{name}</span><b className="reward r-gem">{gemName(gem).replace('Uncut ', '')}</b>
    </Check>
  );
}

/** The same checklist for a character without a build guide. */
export function AnyClassActs({ only }: { only?: ActId }) {
  const { checks } = useCharacter(ANY_CHARACTER);
  return <Acts checks={checks} toggle={(id, on) => setCheck(ANY_CHARACTER, id, on)} only={only} />;
}
