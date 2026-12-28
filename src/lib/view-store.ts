'use client';
// How the player likes the campaign list shown. Kept apart from progress, so it never ends up in a backup.
import { useSyncExternalStore } from 'react';
import type { Filters } from './timeline.ts';

const KEY = 'poe2companion.view';
const DEFAULT: Filters = { hideDone: false, speedrun: false };
let current: Filters | null = null;
const listeners = new Set<() => void>();

function read(): Filters {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    return { hideDone: saved?.hideDone === true, speedrun: saved?.speedrun === true };
  } catch {
    return DEFAULT;
  }
}
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

export const useFilters = () => useSyncExternalStore(subscribe, () => (current ??= read()), () => DEFAULT);
export function setFilter(name: keyof Filters, on: boolean) {
  current = { ...(current ??= read()), [name]: on };
  // With storage blocked the choice still holds until the page closes.
  try { localStorage.setItem(KEY, JSON.stringify(current)); } catch {}
  listeners.forEach((listener) => listener());
}
