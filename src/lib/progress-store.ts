'use client';
// Live progress in the browser. Every read and write goes through here, so adding accounts later means
// changing read() and write() to also talk to a server; no page has to change.
import { useSyncExternalStore } from 'react';
import { clampLevel } from './guide.ts';
import { cleanName, FIRST_PROFILE, freeName, openProfile, parseProfiles, PROFILES_KEY, type Profiles } from './profiles.ts';
import { ANY_CHARACTER, EMPTY_CHARACTER, EMPTY_PROGRESS, STORAGE_KEY, parseProgress, withCharacter, type Progress } from './progress.ts';

let current: Progress | null = null;
let blocked = false;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

// Storage can be blocked or hold bad JSON; both mean starting fresh.
function read(): Progress {
  try {
    return parseProgress(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null')) ?? EMPTY_PROGRESS;
  } catch {
    return EMPTY_PROGRESS;
  }
}

function write(next: Progress) {
  current = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    blocked = false;
  } catch {
    blocked = true;
  }
  notify();
}

// Another tab saved: drop the cached copy so this tab doesn't overwrite it with an old one.
function onStorage(event: StorageEvent) {
  if (event.key === STORAGE_KEY || event.key === PROFILES_KEY || event.key === null) {
    current = null;
    profiles = null;
    notify();
  }
}

function subscribe(listener: () => void) {
  if (!listeners.size) window.addEventListener('storage', onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (!listeners.size) window.removeEventListener('storage', onStorage);
  };
}

const snapshot = () => (current ??= read());

/** Whole progress. Pages are pre-built without it, so the first render always sees an empty one. */
export const useProgress = () => useSyncExternalStore(subscribe, snapshot, () => EMPTY_PROGRESS);
export const useStorageBlocked = () => useSyncExternalStore(subscribe, () => blocked, () => false);
export const useCharacter = (id: string) => useProgress().characters[id] ?? EMPTY_CHARACTER;

/** Changing a character also makes it the open one, which the pages outside the guides follow. */
const change = (id: string, part: Parameters<typeof withCharacter>[2]) =>
  write({ ...withCharacter(snapshot(), id, part, Date.now()), build: id === ANY_CHARACTER ? null : id });

export const setLevel = (id: string, level: number) => change(id, { level: clampLevel(level) });

export function setCheck(id: string, key: string, on: boolean) {
  const checks = { ...(snapshot().characters[id] ?? EMPTY_CHARACTER).checks };
  if (on) checks[key] = 1;
  else delete checks[key];
  change(id, { checks });
}

/** Adds the ticks of one character to another. The first one keeps them. */
export function copyChecks(from: string, to: string) {
  const { characters } = snapshot();
  change(to, { checks: { ...characters[from]?.checks, ...characters[to]?.checks } });
}

/** Opening a guide picks its character. Only looking at a guide you don't play leaves your own character open. */
export function openBuild(id: string) {
  const { build, characters } = snapshot();
  if (build !== id && (characters[id] || !Object.keys(characters).length)) write({ ...snapshot(), build: id });
}
/** Picks the character by hand. null = the checklist without a guide. */
export const pickCharacter = (build: string | null) => write({ ...snapshot(), build });

/** The open character: the one whose ticks every page outside the guides shows. */
export function useOpenCharacter() {
  const id = useProgress().build ?? ANY_CHARACTER;
  const { level, checks } = useCharacter(id);
  return { id, level, checks, toggle: (key: string, on: boolean) => setCheck(id, key, on) };
}

export function removeCharacter(id: string) {
  const { [id]: _, ...characters } = snapshot().characters;
  write({ ...snapshot(), build: snapshot().build === id ? null : snapshot().build, characters });
}

// ---- Profiles ----
let profiles: Profiles | null = null;
function readProfiles(): Profiles {
  try {
    return parseProfiles(JSON.parse(localStorage.getItem(PROFILES_KEY) ?? 'null'));
  } catch {
    return FIRST_PROFILE;
  }
}
const profileSnapshot = () => (profiles ??= readProfiles());
export const useProfiles = () => useSyncExternalStore(subscribe, profileSnapshot, () => FIRST_PROFILE);

/** Saves the profile list first: if that fails nothing else changes, so no profile can get lost. */
function writeProfiles(next: Profiles, progress?: Progress): boolean {
  try {
    localStorage.setItem(PROFILES_KEY, JSON.stringify(next));
  } catch {
    return false;
  }
  profiles = next;
  if (progress) write(progress);
  else notify();
  return true;
}

/** Opens a profile, or makes a new one with that name. False when the browser can't save it. */
export function switchProfile(name: string, fresh?: Progress): boolean {
  if (name === profileSnapshot().active) return true;
  const next = openProfile(profileSnapshot(), snapshot(), name, fresh);
  return writeProfiles(next.profiles, next.progress);
}
export const addProfile = (wanted: string, fresh?: Progress) => switchProfile(freeName(profileSnapshot(), wanted), fresh);
export function renameProfile(wanted: string): boolean {
  const { active, others } = profileSnapshot();
  return !cleanName(wanted) || cleanName(wanted) === active || writeProfiles({ active: freeName({ active: '', others }, wanted), others });
}
/** Only closed profiles can be removed. */
export function removeProfile(name: string) {
  const { active, others: { [name]: _, ...others } } = profileSnapshot();
  writeProfiles({ active, others });
}
/** Takes in a backup without losing anything: it opens as a new profile, unless nothing is saved here yet. */
export function adoptProgress(progress: Progress, name: string): boolean {
  if (Object.keys(snapshot().characters).length) return addProfile(name, progress);
  write(progress);
  return !blocked;
}
export const currentProgress = snapshot;

export const exportProgress = () => JSON.stringify(snapshot(), null, 2);
