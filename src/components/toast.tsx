'use client';
// One short message at the bottom of the screen. Call toast() from anywhere; <Toaster /> in the layout shows it.
import Link from 'next/link';
import { useEffect, useState, useSyncExternalStore } from 'react';

type Toast = { title: string; text?: string; /** Button that also closes the message. */ action?: [label: string, run: () => void]; link?: [label: string, href: string] };
let current: (Toast & { id: number }) | null = null;
let count = 0;
const listeners = new Set<() => void>();
const set = (next: typeof current) => { current = next; listeners.forEach((listener) => listener()); };
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};
/** A new message takes the place of the one that is showing. */
export const toast = (message: Toast) => set({ ...message, id: ++count });

const STAY = 6000;
export function Toaster() {
  const now = useSyncExternalStore(subscribe, () => current, () => null);
  // The last message stays readable while it fades out.
  const [shown, setShown] = useState(now);
  const [held, setHeld] = useState(false);
  if (now && now !== shown) setShown(now);
  // The clock stops while the pointer or the focus is on it.
  useEffect(() => {
    if (!now || held) return;
    const timer = setTimeout(() => set(null), STAY);
    return () => clearTimeout(timer);
  }, [now, held]);
  const close = () => { set(null); setHeld(false); };
  return (
    <div className={`toast ${now ? 'on' : ''}`} role="status" inert={!now} onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
      {shown && (
        <>
          <p><b>{shown.title}</b>{shown.text && <span>{shown.text}</span>}</p>
          {shown.action && <button onClick={() => { shown.action![1](); close(); }}>{shown.action[0]}</button>}
          {shown.link && <Link href={shown.link[1]} onClick={close}>{shown.link[0]}</Link>}
        </>
      )}
    </div>
  );
}
