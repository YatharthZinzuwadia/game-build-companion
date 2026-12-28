'use client';
// Campaign checklist, used by every build and by the pages for any class: one line of areas per act, with the rewards where you pick them up.
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ACTS } from '@/data/campaign';
import { HOW } from '@/data/how';
import { LOOK_SOURCE, ROUTE } from '@/data/where';
import { actHref } from '@/lib/acts';
import { AREA_LIST, areaHref } from '@/lib/areas';
import { actIndex } from '@/lib/guide';
import { ANY_CHARACTER } from '@/lib/progress';
import { copyChecks, useProgress } from '@/lib/progress-store';
import type { BossTips } from '@/lib/bosses';
import { filterStops, nextStep, rewardTone, splitReward, timelineOf, type NextStep, type TimelineStop } from '@/lib/timeline';
import type { Act, ActId, BuildSummary, FreeGem, Source } from '@/lib/types';
import { setFilter, useFilters } from '@/lib/view-store';
import { gemName } from '@/lib/where';
import { useTicks } from './areas';
import { Named } from './preview';
import { Milestones } from './tabs/now';
import { Check, RewardTotals, SourceLine, SourceLink, Steps } from './ui';
import { Directions, TaskLine } from './where';
import { ROUTES } from '@/lib/routes';

type Ticks = { checks: Record<string, 1>; toggle: (id: string, on: boolean) => void; /** Shows which quest rewards this build takes. */ buildId?: string };
type ActsProps = Ticks & {
  /** Index of the act to highlight. */
  current?: number;
  /** The character's level, to warn about a next step that is too hard. */
  level?: number;
  milestones?: Record<ActId, string[]>;
  /** Shows a single act, on its own page. */
  only?: ActId;
  tips: BossTips;
};

const TIMELINES = Object.fromEntries(ACTS.map(({ id }) => [id, timelineOf(id)])) as Record<ActId, TimelineStop[]>;

export function Acts({ checks, toggle, current, level, milestones, buildId, only, tips }: ActsProps) {
  const filters = useFilters();
  const seen = useSeen(!only);
  const acts = ACTS.map((act) => ({ act, ...filterStops(TIMELINES[act.id], checks, filters) }));
  const step = nextStep(ACTS.map(({ id }) => [id, TIMELINES[id]]), checks, filters.speedrun, ACTS[current ?? 0].id);
  const nextId = step.next?.id;
  // The row of the next step exists only once saved progress is in, so a link to it from another page is followed here.
  useEffect(() => {
    if (nextId && location.hash === '#next') document.getElementById('next')?.scrollIntoView();
  }, [nextId]);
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
      <NextBox {...step} only={only} level={level} />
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
            {stops.length > 0 && <ol className="run">{stops.map((stop) => <StopRow key={(stop.area ?? '') + (stop.tasks[0]?.[0] ?? '')} stop={stop} checks={checks} toggle={toggle} buildId={buildId} nextId={nextId} tips={tips} />)}</ol>}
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
function StopRow({ stop: { area, side, wp, how, look, level, bosses, tasks, gems }, nextId, tips, ...ticks }: Ticks & { stop: TimelineStop; nextId?: string; tips: BossTips }) {
  return (
    <li className={`${side ? 'side' : ''} ${tasks.length ? 'has-reward' : ''}`}>
      <h3>{area ? <Link href={areaHref(area)}>{area}</Link> : 'In your maps'}</h3>{level !== undefined && <span className="muted small"> level {level}{wp && ' · waypoint'}{side && ' · side area'}</span>}
      {how && <p><Named>{how}</Named></p>}
      {look && <p><b>Look for:</b> <Named>{look}</Named></p>}
      {bosses.map((name) => <BossLine key={name} name={name} {...tips[name]} />)}
      {tasks.length + gems.length > 0 && (
        <ul className="todo">
          {tasks.map((task) => <TaskRow key={task[0]} task={task} now={task[0] === nextId} {...ticks} />)}
          {gems.map((gem) => <GemRow key={gem.id} gem={gem} now={gem.id === nextId} {...ticks} />)}
        </ul>
      )}
    </li>
  );
}

/** A boss with the resistance to bring. The tips for the fight open with a tap. */
function BossLine({ name, fight, bring }: { name: string } & BossTips[string]) {
  // Inside a summary a link would fight with the tap that opens it, so there the page is linked below the steps.
  return (
    <div className="boss-line">
      {fight ? (
        <details className="how">
          <summary>Boss: {name}{bring && <span className={`bring r-${bring.tone}`}>{bring.text}</span>}</summary>
          <Steps steps={fight.steps} />
          {fight.danger && <p className="bad">Danger: {fight.danger}</p>}
          <SourceLine sources={[fight.source, ...(bring ? [[bring.href, 'Damage types, 24 Dec'] as Source] : [])]} />
        </details>
      ) : <><span className="muted">Boss: {name}</span>{bring && <a className={`bring r-${bring.tone}`} href={bring.href} target="_blank" rel="noopener">{bring.text}</a>}</>}
    </div>
  );
}

function TaskRow({ task, now, checks, toggle, buildId }: Ticks & { task: Act['items'][number]; now: boolean }) {
  const [id, name, text] = task;
  const [reward, note] = splitReward(text);
  return (
    <Check id={id} now={now} checks={checks} toggle={toggle} more={<TaskLine id={id} buildId={buildId} checks={checks} here />}>
      <span className="task">{name}{note && <small>{note}</small>}</span><b className={`reward r-${rewardTone(task)}`}>{reward}</b>
    </Check>
  );
}

function GemRow({ gem, now, checks, toggle }: Ticks & { gem: FreeGem; now: boolean }) {
  // With steps to open, the first part of the text is enough as a name.
  const name = HOW[gem.id] ? gem.text.split(/[.,]/)[0] : gem.text;
  return (
    <Check id={gem.id} now={now} checks={checks} toggle={toggle} more={<Directions id={gem.id} where={gem} checks={checks} here />}>
      <span className="task">{name}</span><b className="reward r-gem">{gemName(gem).replace('Uncut ', '')}</b>
    </Check>
  );
}

/** What to do next, one press away, and the permanent upgrades you walked past. */
function NextBox({ next, behind, only, level }: { next?: NextStep; behind: NextStep[]; only?: ActId; level?: number }) {
  // On the page of one act, a step of another act is on that act's own page.
  const href = ({ act, id }: NextStep) => `${only && act !== only ? actHref(act) : ''}#do-${id}`;
  const place = ({ act, area }: NextStep) => `${area ?? 'In your maps'} · ${ACTS.find(({ id }) => id === act)!.name}`;
  const areaLevel = AREA_LIST.find(({ name }) => name === next?.area)?.level;
  // More than 3 levels below the monsters you hit for little and earn less experience.
  const tooHard = level !== undefined && areaLevel !== undefined && areaLevel > level + 3;
  return (
    <div className="next-box">
      {next ? (
        <Link href={href(next)}>
          <span className="muted small">Next step</span>
          <b>{next.name}</b>
          <span className="muted small">{place(next)}</span>
        </Link>
      ) : <p className="good">Everything here is done.</p>}
      {tooHard && <p className="small"><b className="bad">This area is level {areaLevel}, you are {level}.</b> <Link href={`${ROUTES.farming}#${ACTS.find(({ id }) => id === next!.act)!.name.toLowerCase().replace(' ', '-')}`}>Get levels first</Link>.</p>}
      {behind.length > 0 && (
        <details className="how">
          <summary>{behind.length} permanent {behind.length > 1 ? 'upgrades' : 'upgrade'} left behind</summary>
          <ul>{behind.map((step) => <li key={step.id}><Link href={href(step)}>{step.name}</Link> <span className="muted small">{splitReward(step.task![2])[0]} · {place(step)}</span></li>)}</ul>
        </details>
      )}
    </div>
  );
}

/** The checklist outside the guides, with the ticks of the open character. */
export function OpenActs({ only, builds, tips }: { only?: ActId; builds: BuildSummary[]; tips: BossTips }) {
  const { level, checks, toggle, owner } = useTicks(builds);
  const loose = useProgress().characters[ANY_CHARACTER]?.checks ?? {};
  const missing = owner ? Object.keys(loose).filter((id) => !(id in checks)).length : 0;
  return (
    <>
      {missing > 0 && (
        <div className="offer">
          <p>This list used to keep its own ticks. {missing} of them {missing > 1 ? 'are' : 'is'} not on your {owner!.cls} yet.</p>
          <button className="go" onClick={() => copyChecks(ANY_CHARACTER, owner!.id)}>Add to my {owner!.cls}</button>
          <span className="muted small">Not yours? <Link href={ROUTES.progress}>Reset them</Link></span>
        </div>
      )}
      <Acts checks={checks} toggle={toggle} only={only} current={owner ? actIndex(level) : undefined} level={owner ? level : undefined} buildId={owner?.id} tips={tips} />
    </>
  );
}
