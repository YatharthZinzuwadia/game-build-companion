// Profiles: separate sets of characters in one browser, for example "Solo" and "Co-op". Also the backup code that carries one of them.
// The open profile always lives under the normal progress key, so progress saved before profiles existed is simply the first one.
import { EMPTY_PROGRESS, parseProgress, type Progress } from './progress.ts';

export const PROFILES_KEY = 'poe2companion.profiles';
export type Profiles = { active: string; /** The closed profiles, by name. */ others: Record<string, Progress> };
export const FIRST_PROFILE: Profiles = { active: 'Main', others: {} };

/** Trims a name and cuts it to something that fits a button. */
export const cleanName = (name: string) => name.replace(/\s+/g, ' ').trim().slice(0, 24);
const entries = (others: Record<string, Progress>) => Object.fromEntries(Object.entries(others)) as Record<string, Progress>;

export function parseProfiles(data: unknown): Profiles {
  const { active, others } = (data ?? {}) as { active?: unknown; others?: unknown };
  if (typeof active !== 'string' || !cleanName(active)) return FIRST_PROFILE;
  const list = others && typeof others === 'object' ? Object.entries(others) : [];
  return {
    active: cleanName(active),
    others: entries(Object.fromEntries(list.flatMap(([name, saved]) => {
      const progress = parseProgress(saved);
      return progress && name !== '__proto__' && cleanName(name) !== cleanName(active) ? [[cleanName(name), progress]] : [];
    }))),
  };
}

export const profileNames = ({ active, others }: Profiles) => [active, ...Object.keys(others)];

/** A name that is not taken yet: "Monk", then "Monk 2". */
export function freeName(profiles: Profiles, wanted: string): string {
  const base = cleanName(wanted) || 'Profile';
  const taken = new Set(profileNames(profiles).map((name) => name.toLowerCase()));
  for (let i = 1; ; i++) {
    const name = i === 1 ? base : `${base.slice(0, 20)} ${i}`;
    if (!taken.has(name.toLowerCase())) return name;
  }
}

/** Closes the open profile and opens another one, which may be new. Returns the profile list and the progress to show. */
export function openProfile(profiles: Profiles, current: Progress, name: string, fresh: Progress = EMPTY_PROGRESS): { profiles: Profiles; progress: Progress } {
  const { [name]: saved, ...rest } = profiles.others;
  return { profiles: { active: name, others: { ...rest, [profiles.active]: current } }, progress: saved ?? fresh };
}

const PREFIX = 'POE2-';
async function pipe(bytes: Uint8Array<ArrayBuffer>, through: CompressionStream | DecompressionStream) {
  return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(through)).arrayBuffer());
}

/** Progress as one short line of text that survives chats and addresses. */
export async function toCode(progress: Progress): Promise<string> {
  const packed = await pipe(new TextEncoder().encode(JSON.stringify(progress)), new CompressionStream('deflate-raw'));
  return PREFIX + btoa(String.fromCharCode(...packed)).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
}

/** Reads a code, or a link that holds one. Returns null for anything else. */
export async function fromCode(text: string): Promise<Progress | null> {
  const code = /POE2-([\w-]+)/.exec(text)?.[1];
  // Real codes are a few hundred letters. The limit keeps a hostile one from unpacking forever.
  if (!code || code.length > 40_000) return null;
  try {
    const packed = Uint8Array.from(atob(code.replaceAll('-', '+').replaceAll('_', '/')), (c) => c.charCodeAt(0));
    return parseProgress(JSON.parse(new TextDecoder().decode(await pipe(packed, new DecompressionStream('deflate-raw')))));
  } catch {
    return null;
  }
}
