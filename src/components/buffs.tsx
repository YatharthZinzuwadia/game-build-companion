'use client';
// Every permanent upgrade of the campaign in one list, with the same ticks as the checklist.
import Link from 'next/link';
import { ACTS } from '@/data/campaign';
import { TASKS } from '@/data/where';
import { areaHref } from '@/lib/areas';
import { rewardTone, splitReward } from '@/lib/timeline';
import type { Act, BuildSummary } from '@/lib/types';
import { useTicks } from './areas';
import { RewardTotals } from './ui';
import { TaskLine } from './where';

type Row = { act: Act; task: Act['items'][number] };
/** Unlocks that are no upgrade of the character, such as benches and Atlas steps. */
const NOT_POWER = new Set(['a1a', 'a1g', 'e1', 'e2', 'e10', 'e3', 'e4', 'e5', 'e6', 'e7', 'e9']);
const ROWS: Row[] = ACTS.flatMap((act) => act.items.filter(([id]) => !NOT_POWER.has(id)).map((task) => ({ act, task })));
const toneOf = ({ task }: Row) => rewardTone(task);
const GROUPS: [title: string, rows: Row[]][] = [
  ['Weapon set points', ROWS.filter((row) => toneOf(row) === 'points')],
  ['Spirit', ROWS.filter((row) => toneOf(row) === 'spirit')],
  ['Resistances', ROWS.filter((row) => ['fire', 'cold', 'light'].includes(toneOf(row)))],
  ['Ascendancy', ROWS.filter(({ task: [, , reward] }) => /ascendancy/i.test(reward))],
  ['Life, mana, charms and choices', ROWS.filter((row) => toneOf(row) === 'unlock' && !/ascendancy/i.test(row.task[2]))],
];

export function Buffs({ builds }: { builds: BuildSummary[] }) {
  const { checks, toggle, owner } = useTicks(builds);
  return (
    <>
      <div className="run-bar">
        <p className="muted small">{owner ? `Ticks of your ${owner.cls} (${owner.name})` : 'Ticks of the campaign checklist'}</p>
        <RewardTotals checks={checks} buildId={owner?.id} />
      </div>
      {GROUPS.map(([title, rows]) => {
        const done = rows.filter(({ task: [id] }) => id in checks).length;
        return (
          <section className="zone" key={title}>
            <h2>{title} <span className={`muted small-type ${done === rows.length ? 'good' : ''}`}>{done} of {rows.length}</span></h2>
            <ul className="buffs">
              {rows.map(({ act, task }) => {
                const [id, name, text] = task;
                const [reward, note] = splitReward(text);
                const area = TASKS[id]?.area;
                return (
                  <li key={id} className={id in checks ? 'done' : undefined}>
                    <label>
                      <input type="checkbox" checked={id in checks} onChange={(e) => toggle(id, e.target.checked)} />
                      <b className={`reward r-${rewardTone(task)}`}>{reward}</b>
                      <span className="task">{name}{note && <small className="muted"> {note}</small>}</span>
                    </label>
                    <span className="muted">{act.name}{area && <>, <Link href={areaHref(area)}>{area}</Link></>}</span>
                    <div className="more"><TaskLine id={id} buildId={owner?.id} checks={checks} here /></div>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </>
  );
}
