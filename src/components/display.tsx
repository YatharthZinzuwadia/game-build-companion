'use client';
// How the site looks on this device: the colour theme, and keeping a phone's screen on.
import { useEffect, useSyncExternalStore } from 'react';
import { THEME_COLOR, THEME_KEY, THEMES, type Theme } from '@/lib/theme';
import { ScreenOn } from './screen-on';

let current: Theme | null = null;
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};
function read(): Theme {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return THEMES.find(([id]) => id === saved)?.[0] ?? 'dark';
  } catch {
    return 'dark';
  }
}
const now = () => (current ??= read());

/** Puts the theme on the page. The script in layout.tsx does the same before the first paint. */
function apply() {
  const root = document.documentElement.classList;
  const light = now() === 'light' || (now() === 'device' && matchMedia('(prefers-color-scheme: light)').matches);
  root.add('switching');
  root.toggle('light', light);
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', THEME_COLOR[light ? 'light' : 'dark']);
  requestAnimationFrame(() => requestAnimationFrame(() => root.remove('switching')));
}
function setTheme(theme: Theme) {
  current = theme;
  try { localStorage.setItem(THEME_KEY, theme); } catch {} // Blocked storage: the choice holds until the page closes.
  apply();
  listeners.forEach((listener) => listener());
}

/** Follows the device and the site's other tabs. */
export function ThemeSync() {
  useEffect(() => {
    const device = matchMedia('(prefers-color-scheme: light)');
    const other = (e: StorageEvent) => {
      if (e.key !== THEME_KEY) return;
      current = null;
      apply();
      listeners.forEach((listener) => listener());
    };
    if (now() !== 'dark') apply();
    device.addEventListener('change', apply);
    window.addEventListener('storage', other);
    return () => {
      device.removeEventListener('change', apply);
      window.removeEventListener('storage', other);
    };
  }, []);
  return null;
}

export function DisplayMenu() {
  const theme = useSyncExternalStore(subscribe, now, () => 'dark' as const);
  return (
    <div className="display-menu">
      <span className="seg" role="group" aria-label="Colour theme">
        {THEMES.map(([id, label]) => <button key={id} aria-pressed={theme === id} onClick={() => setTheme(id)}>{label}</button>)}
      </span>
      <ScreenOn />
    </div>
  );
}
