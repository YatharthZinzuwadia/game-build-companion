import Link from 'next/link';
import type { CSSProperties } from 'react';
import { tabHref } from '@/lib/tabs';
import type { Build } from '@/lib/types';

const fact = (build: Build, label: string) => build.facts.find(([name]) => name === label)?.[1];
const accent = (build: Build) => ({ '--accent': build.color }) as CSSProperties;

/** One line per guide, for lists where the class is already named. */
export function BuildLink({ build }: { build: Build }) {
  return (
    <Link className="build-link" href={tabHref(build.slug, 'now')} style={accent(build)}>
      <span className="b-name">{build.name}</span>
      <span className="b-sub">{build.ascendancy} · {fact(build, 'Difficulty')} · {fact(build, 'Weapon')}</span>
    </Link>
  );
}

/** Link to a build guide with its key facts. */
export function BuildCard({ build }: { build: Build }) {
  return (
    <Link className="card build-card" href={tabHref(build.slug, 'now')} style={accent(build)}>
      <header><h3>{build.name}</h3><span className="muted">{build.ascendancy}</span></header>
      <span className="facts">{build.facts.map(([label, value]) => <span className="fact" key={label}><span>{label}</span><b>{value}</b></span>)}</span>
      <span className="open">Open the guide</span>
    </Link>
  );
}
