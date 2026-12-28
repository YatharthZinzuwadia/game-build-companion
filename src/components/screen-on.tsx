'use client';
// Keeps a phone's screen on while it lies next to the game. Off again when the page closes.
import { useEffect, useSyncExternalStore } from 'react';

let wanted = false;
let lock: WakeLockSentinel | null = null;
const listeners = new Set<() => void>();
const tell = () => listeners.forEach((listener) => listener());

async function hold() {
  try {
    lock = await navigator.wakeLock.request('screen');
    if (!wanted) await lock.release();
  } catch {
    // Refused, for example on a low battery: show the switch as off.
    wanted = false;
    tell();
  }
}
async function flip() {
  wanted = !wanted;
  tell();
  if (wanted) await hold();
  else await lock?.release();
}
// The browser drops the lock when you switch to another app. Take it again on return.
const back = () => wanted && document.visibilityState === 'visible' && hold();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

export function ScreenOn() {
  const on = useSyncExternalStore(subscribe, () => wanted, () => false);
  const able = useSyncExternalStore(subscribe, () => 'wakeLock' in navigator && matchMedia('(pointer: coarse)').matches, () => false);
  useEffect(() => {
    document.addEventListener('visibilitychange', back);
    return () => document.removeEventListener('visibilitychange', back);
  }, []);
  return able && <button className="switch" aria-pressed={on} onClick={flip}>Keep screen on</button>;
}
