import CLASSES from '@/data/classes.json';

/** Colour class of each game class: its highest starting attributes, red for Strength, green for Dexterity, blue for Intelligence. */
const TONE = Object.fromEntries((CLASSES as { id: string; str: number; dex: number; int: number }[]).map(({ id, ...stats }) => {
  const most = Math.max(stats.str, stats.dex, stats.int);
  return [id, `t-${(['str', 'dex', 'int'] as const).filter((stat) => stats[stat] === most).join('-')}`];
}));

/** Picture of a class. Decorative: the class name always stands next to it. */
export function Emblem({ cls, size }: { cls: string; size?: number }) {
  return <span className={`emblem ${TONE[cls]}`} style={size ? { '--size': `${size}px` } as React.CSSProperties : undefined} aria-hidden="true"><svg><use href={`/emblems.svg#${cls}`} /></svg></span>;
}
