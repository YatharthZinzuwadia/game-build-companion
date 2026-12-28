'use client';
// Where to find things, and what to do with them.
import Link from 'next/link';
import { ACTS } from '@/data/campaign';
import { MISSING, SPARE } from '@/data/loot';
import { HOW, HOW_SOURCES } from '@/data/how';
import { CUTS, FREE_GEMS, PICKS, TASKS, VENDORS } from '@/data/where';
import { SUP } from '@/data/supports';
import { isReady } from '@/lib/guide';
import type { ActId, Advice, FreeGem, Where } from '@/lib/types';
import { areaHref } from '@/lib/areas';
import { AREA_FACTS } from '@/lib/timeline';
import { gemName, rowsFor, whereOf } from '@/lib/where';
import { useBuild } from './build-context';
import { Named } from './preview';
import { Check, HaveIt, HowTo, SourceLink } from './ui';

/** One line that says where something is. */
export function WhereLine({ where }: { where?: Where }) {
  return where ? (
    <span className="where">
      <b>{where.area ?? 'Where'}:</b> <Named>{where.text}</Named> {where.map && <><SourceLink source={where.map} /> · </>}<SourceLink source={where.source} />
    </span>
  ) : null;
}

/** The area of a task and its steps. Without steps it falls back to the one-line text. `here` = the area is already in the heading above. */
export function Directions({ id, where, open, checks, here }: { id: string; where?: Where; open?: boolean; checks?: Record<string, 1>; here?: boolean }) {
  const { area, source } = where ?? {};
  const how = HOW[id];
  return (
    <>
      {!how && (here ? where && !('id' in where) && <WhereLine where={{ ...where, area: undefined }} /> : <WhereLine where={where} />)}
      {how && !here && area && <span className="where"><b>Where:</b> <Link href={areaHref(area)}>{area}</Link></span>}
      {how && <HowTo steps={how} open={open} sources={[source, HOW_SOURCES[id]].filter((s) => s !== undefined)} />}
      <HaveIt id={id} checks={checks} />
    </>
  );
}

/** Where a checklist item is, and which reward the build takes there. */
export function TaskLine({ id, buildId, open, checks, here }: { id: string; buildId?: string; open?: boolean; checks: Record<string, 1>; here?: boolean }) {
  const picks = buildId ? PICKS[buildId] : undefined;
  return (
    <>
      {picks?.of[id] && <span className="where"><b>Pick:</b> {picks.of[id][0]}. <SourceLink source={picks.of[id][2] ?? picks.source} /></span>}
      <Directions id={id} where={TASKS[id]} open={open} checks={checks} here={here} />
    </>
  );
}

/** The same line for a gem or item by name. */
export function WhereFor({ name }: { name: string }) {
  const card = useBuild().previews?.cards[name];
  return card ? <WhereLine where={whereOf(card, SUP[name])} /> : null;
}

/** Orders for one situation each, for example "Spare uncut gem: use it on Eviscerate". */
export function AdviceList({ rows }: { rows: Advice[] }) {
  const { build } = useBuild();
  const fill = (text: string) => <Named currency>{text}</Named>;
  return (
    <dl className="advice">
      {rowsFor(rows, build.id).map(({ what, act, text, source }) => (
        <div key={what}>
          <dt><Named currency>{what}</Named></dt>
          <dd>
            {act && <b className="act">{act} </b>}
            {typeof text === 'string' ? fill(text) : <ol>{text.map((step) => <li key={step}>{fill(step)}</li>)}</ol>} <SourceLink source={source} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

type Ticks = { checks: Record<string, 1>; toggle: (id: string, on: boolean) => void };

/** Free uncut gems as a checklist. */
function FreeGemList({ gems, checks, toggle }: Ticks & { gems: FreeGem[] }) {
  return <ul className="todo">{gems.map((gem) => <Check key={gem.id} id={gem.id} checks={checks} toggle={toggle} more={<Directions id={gem.id} where={gem} />}>{gemName(gem)}</Check>)}</ul>;
}

/** What to cut, free gems, spares and missing items for one act. The Now tab passes `now`: only open gems you are strong enough for. */
export function ActAdvice({ act, now }: { act: ActId; now?: boolean }) {
  const { build, level, checks, toggle } = useBuild();
  const cuts = CUTS[build.id]?.[act] ?? [];
  const gems = (FREE_GEMS[act] ?? []).filter(({ id, area }) => !now || (!(id in checks) && AREA_FACTS.get(area)!.level <= level + 2));
  const { name, lv } = ACTS.find(({ id }) => id === act)!;
  // General orders can be wrong for a guide that isn't written this far.
  const ready = isReady(build, lv[0]);
  const spare = ready ? SPARE[act] ?? [] : [];
  const missing = ready ? MISSING[act] ?? [] : [];
  return (
    <>
      {cuts.length > 0 && <div className="card"><header><h2>What to cut your gems into · {name}</h2></header><ol className="steps">{cuts.map((line) => <li key={line}><Named>{line}</Named></li>)}</ol></div>}
      {spare.length > 0 && <div className="card"><header><h2>Spare items? Do this</h2></header><AdviceList rows={spare} /></div>}
      {missing.length > 0 && <div className="card"><header><h2>Missing something? Do this</h2></header><AdviceList rows={missing} /></div>}
      {gems.length > 0 && <div className="card"><header><h2>Free gems · {name}</h2></header><FreeGemList gems={gems} checks={checks} toggle={toggle} /></div>}
    </>
  );
}

/** Who sells and does what in the act's town. */
export function Vendors({ act }: { act: ActId }) {
  const rows = VENDORS[act] ?? [];
  const town = ACTS.find(({ id }) => id === act)!.hub;
  return rows.length > 0 && <div className="card"><header><h2>Who to visit · {town}</h2></header><AdviceList rows={rows} /></div>;
}
