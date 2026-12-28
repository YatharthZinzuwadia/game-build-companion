import Link from 'next/link';
import { CrumbsLd } from './json-ld';

/** Breadcrumb line above a page title. */
export function Crumbs({ trail, here }: { trail: [href: string, label: string][]; here: string }) {
  return (
    <nav className="crumbs muted small" aria-label="Breadcrumb">
      {trail.map(([href, label]) => <span key={href}><Link href={href}>{label}</Link> / </span>)}
      <span aria-current="page">{here}</span>
      <CrumbsLd trail={trail} here={here} />
    </nav>
  );
}
