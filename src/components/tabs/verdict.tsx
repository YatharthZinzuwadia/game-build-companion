'use client';
// "Verdict" tab: why this build, the best build of its class, and the sourced facts of every guide for that class.
import type { CSSProperties } from 'react';
import { COMPARE, FACTS, LADDER, LIMITS, SOURCES, type FactId } from '@/data/compare';
import { RANKED } from '@/data/rankings';
import type { BuildSummary, Source } from '@/lib/types';
import { useBuild } from '../build-context';
import { Named } from '../preview';
import { ClassVerdict } from '../rankings';

const Out = ({ url, children }: { url: string; children: string }) => <a href={url} target="_blank" rel="noopener">{children}</a>;
const accent = (build: BuildSummary) => ({ '--accent': build.color }) as CSSProperties;

/** Every guide of this class next to each other. Other classes stay out: you can't switch class on a character. */
export function VerdictTab({ builds }: { builds: BuildSummary[] }) {
  const { build } = useBuild();
  const same = [builds.find((b) => b.id === build.id)!, ...builds.filter((b) => b.classId === build.classId && b.id !== build.id)];
  const rows = same.flatMap((b) => {
    const ladder = COMPARE[b.id]?.ladder;
    return ladder ? [ladder.build, ...(ladder.ascendancy ? [ladder.ascendancy] : [])].map(([name, count]) => ({ name, count, build: b, url: ladder.url })) : [];
  });
  const most = Math.max(...rows.map(({ count }) => count));
  return (
    <div className="grid">
      <ClassVerdict classId={build.classId} own={build.id} />
      <div className="card wide">
        <header><h2>Why {build.name}</h2></header>
        <ul>{build.why.map(({ text, source: [url, label] }) => <li key={text}><Named>{text}</Named> <span className="small"><Out url={url}>{label}</Out></span></li>)}</ul>
      </div>
      <div className="card wide">
        <header><h2>{same.length > 1 ? `${build.cls} builds side by side` : `${build.name} in facts`}</h2><span className="muted">Sources for 1.0 or later</span></header>
        <div className="scroll">
          <table className="versus">
            <thead><tr><th />{same.map((b) => <th key={b.id} style={accent(b)}>{b.name}<span className="small">{b.ascendancy}</span></th>)}</tr></thead>
            <tbody>
              {same.some((b) => RANKED.some((r) => r.guide === b.id)) && (
                <tr>
                  <th scope="row">Tier, lists averaged</th>
                  {same.map((b) => <td key={b.id}><b>{RANKED.find((r) => r.guide === b.id)?.tier ?? 'Not rated by any list'}</b></td>)}
                </tr>
              )}
              {(Object.keys(FACTS) as FactId[]).map((id) => (
                <tr key={id}>
                  <th scope="row">{FACTS[id]}</th>
                  {same.map((b) => {
                    const fact = COMPARE[b.id]?.facts[id];
                    return <td key={b.id}>{fact ? <>{fact[0]}<div className="small muted"><Out url={fact[1][0]}>{fact[1][1]}</Out></div></> : <span className="muted">No 1.0 source found</span>}</td>;
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {rows.length > 0 && <div className="card">
        <header><h2>{LADDER.title}</h2><Out url={LADDER.url}>{`${LADDER.total.toLocaleString('en')} characters`}</Out></header>
        {rows.map(({ name, count, build: b, url }) => (
          <div className="lad" key={name} style={accent(b)}>
            <Out url={url}>{name}</Out><div><i style={{ width: `${(count / most) * 100}%` }} /></div><span>{((count / LADDER.total) * 100).toFixed(1)}%</span>
          </div>
        ))}
      </div>}
      <div className="card">
        <header><h2>What this can’t tell you</h2></header>
        <ul>{LIMITS.map((text) => <li key={text}>{text}</li>)}</ul>
      </div>
      <div className="card">
        <header><h2>Sources and assumptions</h2></header>
        <ul>{([[build.guide, 'Main guide of this build'], [build.planner, 'Its passive planner'], ...SOURCES] satisfies Source[]).map(([url, label]) => <li key={url}><Out url={url}>{label}</Out></li>)}</ul>
        <p className="muted">Assumed: softcore trade league, new characters, trading allowed. Passive names come from Path of Building data. Not tested in game.</p>
      </div>
    </div>
  );
}
