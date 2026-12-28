'use client';
// Frame around every tab of a build guide: build switch, level control and tab links.
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, type CSSProperties, type ReactNode } from 'react';
import { ACTS } from '@/data/campaign';
import { actIndex, isReady, MAX_LEVEL, stageAt } from '@/lib/guide';
import { TABS, tabHref } from '@/lib/tabs';
import type { Build, BuildSummary } from '@/lib/types';
import { useProgress } from '@/lib/progress-store';
import { BuildProvider, useBuild } from './build-context';
import { Emblem } from './emblem';
import { announceLevel } from './level-news';
import { Menu } from './menu';
import { ROUTES } from '@/lib/routes';

export function BuildShell({ build, builds, children }: { build: Build; builds: BuildSummary[]; children: ReactNode }) {
  const tab = usePathname().slice(ROUTES.builds.length).split('/')[2] ?? 'now';
  return (
    <BuildProvider build={build}>
      <div className="guide" style={{ '--accent': build.color } as CSSProperties}>
        <header className="top">
          <div className="wrap">
            <h1 className="sr-only">{build.name} {build.ascendancy} ({build.cls}) build guide</h1>
            <div className="guide-bar">
              <BuildSwitch build={build} builds={builds} tab={tab} />
              <LevelControl />
            </div>
            <nav className="tabs" aria-label="Guide sections">
              {TABS.map((t) => (
                <Link key={t.id} href={tabHref(build.slug, t.id)} aria-current={t.id === tab ? 'page' : undefined}>{t.label}</Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="wrap progress-dependent"><NotReady />{children}</main>
      </div>
    </BuildProvider>
  );
}

/** The open build. Pressing it opens every build, grouped by class, with the levels of your characters. */
function BuildSwitch({ build, builds, tab }: { build: Build; builds: BuildSummary[]; tab: string }) {
  const { characters } = useProgress();
  const [open, setOpen] = useState(false);
  const sorted = [...builds].sort((a, b) => a.cls.localeCompare(b.cls));
  return (
    <>
      <button className="build-open" onClick={() => setOpen(true)} aria-haspopup="dialog">
        <Emblem cls={build.classId} size={46} />
        <span><span className="b-name">{build.name}</span><span className="b-sub">{build.cls} · {build.ascendancy}</span></span>
      </button>
      <Menu title="Choose a build" open={open} onClose={() => setOpen(false)} width={860}>
        <nav className="roster" aria-label="Builds">
          {open && sorted.map((b) => (
            <Link key={b.id} href={tabHref(b.slug, tab)} aria-current={b.id === build.id || undefined} style={{ '--accent': b.color } as CSSProperties} onClick={() => setOpen(false)}>
              <Emblem cls={b.classId} />
              <span><span className="b-name">{b.name}</span><span className="b-sub">{b.cls} · {b.ascendancy}</span></span>
              {characters[b.id] && <span className="saved">level {characters[b.id].level}</span>}
            </Link>
          ))}
        </nav>
      </Menu>
    </>
  );
}

/** Warns when the character is past the part of the guide that is written. */
function NotReady() {
  const { build, level } = useBuild();
  return !isReady(build, level) && (
    <p className="note">This guide is written up to level {build.readyTo}. The rest is being added. Until then, keep the level {build.readyTo} setup and follow the passive order.</p>
  );
}

function LevelControl() {
  const { build, level, changeLevel, passives } = useBuild();
  // One level at a time: say what it brings.
  const step = (by: number) => {
    changeLevel(level + by);
    if (level + by <= MAX_LEVEL) announceLevel(build, level, level + by, passives && passives !== 'failed' ? passives.path : undefined);
  };
  // Text being typed; null shows the real level.
  const [draft, setDraft] = useState<string | null>(null);
  const commit = () => {
    if (draft) changeLevel(Number(draft));
    setDraft(null);
  };
  return (
    <div className="lvl progress-dependent">
      <div className="lvl-num">
        <label htmlFor="lvl-input">Level</label>
        <button aria-label="One level down" onClick={() => step(-1)}>−</button>
        <input id="lvl-input" type="number" min={1} max={MAX_LEVEL} inputMode="numeric" value={draft ?? level}
          onChange={(e) => setDraft(e.target.value)} onBlur={commit} onKeyDown={(e) => e.key === 'Enter' && commit()} />
        <button aria-label="One level up" onClick={() => step(1)}>+</button>
      </div>
      <div className="lvl-bar">
        <span id="lvl-where"><b>{ACTS[actIndex(level)].name}</b> · {stageAt(build, level).name}</span>
        <input type="range" min={1} max={MAX_LEVEL} value={level} aria-label="Character level" onChange={(e) => changeLevel(Number(e.target.value))} />
        <div className="bands" aria-hidden="true">
          {ACTS.map((a) => <i key={a.id} style={{ flex: a.lv[1] - a.lv[0] + 1 }}>{a.name.replace('Act ', 'A')}</i>)}
        </div>
      </div>
    </div>
  );
}
