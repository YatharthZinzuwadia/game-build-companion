'use client';
// Quick search: Ctrl+K or / from anywhere, then type, arrows and Enter.
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { Hit } from '@/lib/search';
import { useProgress } from '@/lib/progress-store';
import { Menu } from './menu';

const EXAMPLES = ['Kabala', 'Venom Draught', 'Spirit', 'Hunting Grounds', 'Eviscerate'];

export function QuickSearch() {
  const router = useRouter();
  const { build } = useProgress();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [find, setFind] = useState<typeof import('@/lib/search')['search'] | null>(null);
  const [failed, setFailed] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);

  const show = useCallback(() => {
    setOpen(true);
    setFailed(false);
    import('@/lib/search').then(({ search }) => setFind(() => search), () => setFailed(true));
  }, []);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      const typing = (e.target as HTMLElement).closest?.('input,textarea,select,[contenteditable]');
      if ((e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey)) {
        e.preventDefault();
        // One window at a time: search replaces an open menu.
        document.querySelectorAll<HTMLDialogElement>('dialog[open]').forEach((el) => !el.contains(input.current) && el.close());
        show();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [show]);
  // The words of last time stay, selected, so typing replaces them.
  useEffect(() => { if (open) input.current?.select(); }, [open]);

  const hits: Hit[] = find ? find(query, build) : [];
  const go = (hit: Hit) => {
    close();
    router.push(hit.href);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (step && hits.length) {
      e.preventDefault();
      const next = (active + step + hits.length) % hits.length;
      setActive(next);
      list.current?.children[next]?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter' && hits[active]) go(hits[active]);
  };
  const type = (text: string) => { setQuery(text); setActive(0); };

  return (
    <>
      <button className="open-search" onClick={show} aria-keyshortcuts="Control+K /">Search <kbd>Ctrl K</kbd></button>
      <Menu title="Search" open={open} onClose={close} width={640}>
        <div className="search">
          <input ref={input} type="search" autoFocus value={query} onChange={(e) => type(e.target.value)} onKeyDown={onKeyDown} placeholder="Boss, area, quest, gem or item"
            role="combobox" aria-label="Search the guide" aria-expanded={hits.length > 0} aria-controls="hits" aria-activedescendant={hits.length ? `hit-${active}` : undefined} />
          <ul id="hits" role="listbox" aria-label="Results" ref={list}>
            {hits.map((hit, i) => (
              <li key={hit.href + hit.name + hit.kind} id={`hit-${i}`} role="option" aria-selected={i === active} onPointerMove={() => setActive(i)} onClick={() => go(hit)}>
                <b>{hit.name}</b><span className="kind">{hit.kind}</span><span className="muted">{hit.note}</span>
              </li>
            ))}
          </ul>
          {failed && <p>The search did not load. Close this window and try again.</p>}
          {find && query.trim() && !hits.length && <p>Nothing found for “{query.trim()}”. Try one word of the name.</p>}
          {!query.trim() && <p className="muted">Try {EXAMPLES.map((word) => <button key={word} onClick={() => { type(word); input.current?.focus(); }}>{word}</button>)}</p>}
        </div>
      </Menu>
    </>
  );
}
