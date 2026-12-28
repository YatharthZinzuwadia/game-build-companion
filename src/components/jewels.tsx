'use client';
// Crafting on the Loot tab: the weapon for this level, and jewels: which ones a build wants, when its sockets open, and what to do with the rest.
import { Fragment } from 'react';
import Link from 'next/link';
import { CRAFTS, JEWEL_BASIS, JEWEL_JOBS, JEWEL_NEVER, JEWEL_NOTE, jewelOrders, JEWELS } from '@/data/crafting';
import { joined, socketLevels } from '@/lib/passives';
import { useBuild } from './build-context';
import { Named } from './preview';
import { HowTo, SourceLine, Steps } from './ui';
import { AdviceList } from './where';
import { ROUTES } from '@/lib/routes';

/** The step-by-step jobs, closed so that the orders stay easy to scan. */
export function JewelJobs() {
  return JEWEL_JOBS.map(({ name, steps, sources }) => (
    <div className="after" key={name}><b>{name}</b><HowTo steps={steps} /><SourceLine sources={sources} /></div>
  ));
}

/** The card on a build's Loot tab. */
export function JewelCard() {
  const { build, level, passives } = useBuild();
  const plan = JEWELS[build.id];
  const sockets = passives && passives !== 'failed' ? socketLevels(passives.tree, passives.path) : [];
  const next = sockets.find((at) => at > level);
  return (
    <div className="card">
      <header><h2>Jewels</h2><Link href={ROUTES.crafting}>All about crafting</Link></header>
      <p className="muted"><Named>{JEWEL_NOTE}</Named></p>
      {plan.wants.map(({ colour, lines }) => (
        <Fragment key={lines[0] + colour}>
          <p><b>{lines.length > 1 ? `You want ${colour === 'Emerald' ? 'an' : 'a'} ${colour} with one of these lines, best first:` : `You need ${colour === 'Emerald' ? 'an' : 'a'} ${colour} with this line:`}</b></p>
          <ol>{lines.map((line) => <li key={line}>{line}</li>)}</ol>
        </Fragment>
      ))}
      <p className="small muted">{plan.proof}</p><SourceLine sources={plan.sources} />
      {sockets.length > 0 && <p><b>{next ? `Your ${sockets[0] === next ? 'first' : 'next'} jewel socket opens at level ${next}.` : 'All your jewel sockets are open.'}</b> {sockets.length === 1 ? 'It is the only one.' : `All ${sockets.length}: level ${joined(sockets)}.`}</p>}
      <h3 className="after">What to do with each jewel</h3>
      <p className="muted">Follow the first line that fits.</p>
      <AdviceList rows={[...jewelOrders({ colours: [...new Set(plan.wants.map(({ colour }) => colour))], sockets: sockets.length || 1 }), ...JEWEL_NEVER]} />
      <JewelJobs />
      <p className="small muted after">{JEWEL_BASIS}</p>
    </div>
  );
}

/** How to make a weapon at the character's level. */
export function CraftCard() {
  const { build, level } = useBuild();
  const craft = CRAFTS.find(({ from, to }) => level >= from && level <= to)!;
  return (
    <div className="card">
      <header><h2>Craft your weapon · level {craft.from} to {craft.to}</h2><Link href={`${ROUTES.crafting}#weapon`}>Every level</Link></header>
      <p className="muted">The base for your level is in the base list on this tab.</p>
      <Steps steps={craft.own?.[build.id] ?? craft.steps} />
      <SourceLine sources={craft.sources} />
    </div>
  );
}
