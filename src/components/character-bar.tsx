'use client';
// Your character on every page outside the guides: which one, its level, and the way to its guide and next step.
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, type CSSProperties } from 'react';
import { ACTS } from '@/data/campaign';
import { actIndex, MAX_LEVEL } from '@/lib/guide';
import { pickCharacter, setLevel, useProgress } from '@/lib/progress-store';
import { tabHref } from '@/lib/tabs';
import type { BuildSummary } from '@/lib/types';
import { Emblem } from './emblem';
import { announceLevel } from './level-news';
import { Menu } from './menu';
import { ROUTES } from '@/lib/routes';

export function CharacterBar({ builds }: { builds: BuildSummary[] }) {
  const inGuide = usePathname().startsWith(`${ROUTES.builds}/`);
  const { build: id, characters } = useProgress();
  const [open, setOpen] = useState(false);
  // A guide has the same controls in its own header.
  if (inGuide) return null;
  const build = builds.find((b) => b.id === id);
  const yours = builds.filter((b) => characters[b.id]);
  const level = (build && characters[build.id]?.level) ?? 1;
  const go = (next: number) => {
    setLevel(build!.id, next);
    announceLevel(build!, level, next);
  };
  const pick = (next: string | null) => {
    pickCharacter(next);
    setOpen(false);
  };
  return (
    // The empty bar keeps its place while saved progress loads, so nothing jumps. See the script in layout.tsx.
    <div className="char-bar" style={build && { '--accent': build.color } as CSSProperties}>
      {(build || yours.length > 0) && (
        <div className="wrap">
          <button className="char-pick" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-label={`Change character. Now: ${build ? `${build.cls}, ${build.name}` : 'none'}`}>
            {build ? <><Emblem cls={build.classId} size={34} /><span><b>{build.cls}</b> <span className="muted">{build.name}</span></span></> : <span className="muted">No character</span>}
          </button>
          {build && (
            <>
              <div className="char-level">
                <button aria-label="One level down" disabled={level <= 1} onClick={() => go(level - 1)}>−</button>
                <span><span className="sr-only">Level </span><b>{level}</b></span>
                <button aria-label="One level up" disabled={level >= MAX_LEVEL} onClick={() => go(level + 1)}>+</button>
                <span className="muted small">{ACTS[actIndex(level)].name}</span>
              </div>
              <div className="char-links">
                <Link href={`${tabHref(build.slug, 'campaign')}#next`}>Next step</Link>
                <Link href={tabHref(build.slug, 'now')}>Guide</Link>
              </div>
            </>
          )}
          <Menu title="Your characters" open={open} onClose={() => setOpen(false)}>
            <div className="roster">
              {yours.map((b) => (
                <button key={b.id} aria-pressed={b.id === id} style={{ '--accent': b.color } as CSSProperties} onClick={() => pick(b.id)}>
                  <Emblem cls={b.classId} />
                  <span><span className="b-name">{b.name}</span><span className="b-sub">{b.cls} · {b.ascendancy}</span></span>
                  <span className="saved">level {characters[b.id].level}</span>
                </button>
              ))}
              <button aria-pressed={!build} onClick={() => pick(null)}><span><span className="b-name">Without a guide</span><span className="b-sub">Only the campaign list</span></span></button>
              <p className="muted small">To add one, open its guide and set your level.</p>
            </div>
          </Menu>
        </div>
      )}
    </div>
  );
}
