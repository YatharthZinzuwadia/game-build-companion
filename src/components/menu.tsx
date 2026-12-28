'use client';
// A window over the page, framed like the game's menus. The browser's own dialog keeps the focus inside and closes on Escape.
import { useEffect, useRef, type ReactNode } from 'react';

export function Menu({ title, open, onClose, width, children }: { title: string; open: boolean; onClose: () => void; width?: number; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);
  return (
    <dialog className="menu" ref={ref} aria-label={title} onClose={onClose} style={width ? { '--menu': `${width}px` } as React.CSSProperties : undefined}
      // A press on the dialog itself, not on what it holds, is a press on the backdrop.
      onClick={(e) => e.target === e.currentTarget && onClose()}>
      <header><h2>{title}</h2><button className="close" aria-label="Close" onClick={onClose}>×</button></header>
      {children}
    </dialog>
  );
}
