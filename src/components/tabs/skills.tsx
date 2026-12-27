'use client';
// "Skills" tab: gems, supports, spirit order and ascendancy table.
import { TRIAL_STEPS } from '@/data/how';
import { SUP } from '@/data/supports';
import { SUPPORT_AREAS } from '@/data/where';
import { lockOf } from '@/lib/guide';
import { ATTRIBUTES, attributesAt, cursorForLevel, supportNeeds } from '@/lib/passives';
import type { Source, Stage } from '@/lib/types';
import { useBuild } from '../build-context';
import { Named, Preview, PreviewHint } from '../preview';
import { WhereFor } from '../where';
import { HaveIt, HowTo, SetBadge, SideNote, SourceLine, SourceLink, StagePicker } from '../ui';

// Orb needed for each socket; the first two are free.
const ORBS = ['', '', 'Lesser', 'Greater', 'Perfect'];

// About when a third, fourth and fifth socket come within reach: Acts 2, 4 and maps.
const SOCKET_LEVELS = [1, 1, 16, 45, 65];
const SUPPORT_RULE: Source = ['https://wikily.gg/path-of-exile-2/glossary/support-gem-requirements', 'Support gem rule'];

/** Says which attributes the supports of a stage need beyond what the passives give. Shows nothing when the passives cover them. */
function AttributeNeeds({ stage }: { stage: Stage }) {
  const { build, level, passives, previews } = useBuild();
  if (!previews || !passives || passives === 'failed') return null;
  // Another stage than yours is judged at its first level. Only gems and sockets you can have by then count.
  const at = level >= stage.from && level <= stage.to ? level : stage.from;
  const usable = (name: string, i: number) => at >= SOCKET_LEVELS[i] && at >= (SUPPORT_AREAS[SUP[name] - 1] ?? 65);
  const needs = supportNeeds(build.loadout[stage.id].filter(({ s }) => build.skills[s].lv <= at)
    .flatMap(({ sup }) => sup.filter(usable).map((name) => previews.cards[name]?.color)));
  const have = attributesAt(passives.tree, passives.path, cursorForLevel(passives.path, at));
  const short = ATTRIBUTES.flatMap((name, i) => (needs[i] > have[i] ? [{ name, need: needs[i], have: have[i] }] : []));
  if (!short.length) return null;
  return (
    <p className="note">
      <b>Attributes to get from gear:</b> {short.map(({ name, need, have: own }) => `${need - own} ${name} (your supports need ${need}, class and passives give ${own} at level ${at})`).join(', ')}.
      {' '}Every support asks for 5 of its colour, all skills added up. Look on rings, amulet and belt. Until you have it, leave the last sockets empty. <SourceLink source={SUPPORT_RULE} />
    </p>
  );
}

/** byLevel: Ascendancy skills get their sockets with your level, not from orbs. */
function Supports({ names, inside = [], byLevel }: { names: string[]; inside?: string | string[]; byLevel: boolean }) {
  // Skill gems go in front of the supports.
  const skills = [inside].flat();
  return (
    <ol className="sockets">
      {[...skills, ...names].map((name, i) => (
        <li key={name}>
          <span className={`pip ${i > 1 ? 'paid' : ''}`} title={byLevel ? 'Opens with your level' : ORBS[i] ? `Needs a ${ORBS[i]} Jeweller Orb` : 'Free socket'}>{i + 1}</span>
          <span><Preview name={name} /></span>
          <span className="tier">{skills.includes(name) ? 'Skill gem' : SUP[name] ? `Uncut support ${SUP[name]}` : 'Lineage drop'}{byLevel && i > 1 && ' · opens with your level'}{!byLevel && ORBS[i] && <> · <Preview name={`${ORBS[i]} Jeweller's Orb`}>{`${ORBS[i]} orb`}</Preview></>}</span>
        </li>
      ))}
    </ol>
  );
}

export function SkillsTab() {
  const { build, level, checks, stageOf } = useBuild();
  const id = stageOf('skills');
  return (
    <>
      <div className="bar"><StagePicker tab="skills" /></div>
      <p className="muted">Sockets 1–2 are free. 3, 4, 5 need a Lesser, Greater, Perfect Jeweller’s Orb. Fill them in number order. <b>Spirit:</b> <Named>{build.spirit[id]}</Named> <PreviewHint /></p>
      <SideNote note={build.stageNotes?.[id]} />
      <AttributeNeeds stage={build.stages.find((stage) => stage.id === id)!} />
      <div className="grid">
        {build.loadout[id].map(({ s, set, sup, inside, isNew, tip }) => {
          const skill = build.skills[s];
          const lock = lockOf(build, s, level, checks);
          return (
            <article className={`card skill ${lock ? 'locked' : ''}`} key={s}>
              <header><h2><Preview name={s} /></h2><span><SetBadge set={set} /> {isNew && <span className="badge new">{isNew}</span>}</span></header>
              <div className="chips">
                {!(lock && skill.role === 'Ascendancy') && <span className="chip">{skill.role}</span>}
                {skill.t > 0 ? <><span className="chip">Uncut gem {skill.t}</span><span className="chip">Level {skill.lv}+</span></>
                  : lock && <span className="chip">{lock}</span>}
                {skill.attr && <span className="chip">{skill.attr}</span>}
              </div>
              <p className="what">{skill.what}{tip && <b> <Named>{tip}</Named></b>}</p>
              <WhereFor name={s} />
              {sup.length > 0 && <Supports names={sup} inside={inside} byLevel={skill.role === 'Ascendancy'} />}
            </article>
          );
        })}
        <div className="card wide">
          <header><h2>Ascendancy order</h2></header>
          <div className="scroll">
            <table>
              <thead><tr><th>#</th><th>Where</th><th>Take</th><th>Why</th></tr></thead>
              <tbody>{build.asc.map((row, i) => <tr key={row[0]}>{row.map((cell, column) => <td key={cell}><Named>{cell}</Named>{column === 1 && <><HowTo steps={TRIAL_STEPS[i]} /><HaveIt id={`asc${i + 1}`} /></>}</td>)}</tr>)}</tbody>
            </table>
          </div>
          {Object.entries(build.ascNotes ?? {}).map(([row, note]) => <SideNote key={row} note={note} />)}
          {(build.mastery || build.anoint) && <p className="muted">{build.mastery} <Named>{build.anoint}</Named></p>}
        </div>
      </div>
      <SourceLine sources={build.sources} />
    </>
  );
}
