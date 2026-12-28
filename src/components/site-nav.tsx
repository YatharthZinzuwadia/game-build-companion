'use client';
// The bar above every page: links on a computer, a menu window on a phone.
import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import logo from '@/app/icon.svg';
import { GAMES, isHere, PAGES } from '@/lib/nav';
import { SITE_NAME } from '@/lib/site';
import { Menu } from './menu';
import { DisplayMenu } from './display';
import { QuickSearch } from './search';

export function SiteNav() {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [display, setDisplay] = useState(false);
  const [games, setGames] = useState(false);
  const current = (href: string) => (isHere(href, path) ? 'page' : undefined);
  return (
    <nav className="site wrap" aria-label="Site">
      <Link className="site-name" href="/"><Image src={logo as StaticImageData} alt="" width={30} height={30} unoptimized loading="eager" />{SITE_NAME}</Link>
      <button className="pick-game" aria-label="Choose a game" aria-haspopup="dialog" onClick={() => setGames(true)} />
      {PAGES.map(([href, label]) => <Link key={href} href={href} aria-current={current(href)}>{label}</Link>)}
      <QuickSearch />
      <button className="open-display" aria-label="Display" title="Display" aria-haspopup="dialog" onClick={() => setDisplay(true)} />
      <button className="open-menu" onClick={() => setMenu(true)}>Menu</button>
      <Menu title="Menu" open={menu} onClose={() => setMenu(false)}>
        <div className="menu-links">
          {PAGES.map(([href, label, about]) => <Link key={href} href={href} aria-current={current(href)} onClick={() => setMenu(false)}>{label}<small>{about}</small></Link>)}
        </div>
        {menu && <DisplayMenu />}
      </Menu>
      <Menu title="Display" open={display} onClose={() => setDisplay(false)}><DisplayMenu /></Menu>
      <Menu title="Games" open={games} onClose={() => setGames(false)}>
        <div className="menu-links">
          {GAMES.map(({ name, href }) => (href ? <Link key={name} href={href} aria-current="true" onClick={() => setGames(false)}>{name}</Link> : <span key={name}>{name}<small>Coming soon</small></span>))}
        </div>
      </Menu>
    </nav>
  );
}
