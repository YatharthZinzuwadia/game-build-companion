// A build guide as a .build file for the game's own Build Planner. Format, version 1: https://www.pathofexile.com/developer/docs/game
import { ASCEND_BY } from '../data/campaign.ts';
import PLANNER from '../data/planner.json' with { type: 'json' };
import type { Build, PathData, Stage } from './types.ts';

type Levels = [from: number, to: number];
type Passive = { id: string; level_interval: Levels; weapon_set?: number; additional_text?: string };
type Gem = { id: string; level_interval: Levels; additional_text?: string; support_skills?: string[] };
type Slot = { inventory_id: string; slot_x?: number; level_interval: Levels; additional_text: string };
export type PlannerFile = { name: string; author: string; link: string; description: string; ascendancy: string; passives: Passive[]; skills: Gem[]; inventory_slots: Slot[] };

const LAST = 100;
const GEMS = PLANNER.gems as unknown as Record<string, [skill: string | null, support: string | null, meta: boolean]>;
const TREES = PLANNER.ascendancies as unknown as Record<string, { id: string; start: string; nodes: Record<string, [name: string, id: string, links: string[]]> }>;

/** Braces are part of the game's text markup. */
const clean = (text: string) => text.replace(/[{}]/g, '');
const straight = (text: string) => text.replaceAll('’', "'");

/** Every point with the levels it is held for. A refunded point ends one level before the refund. */
function passives({ act, info }: PathData): Passive[] {
  type Held = { node: number; set: number; from: number; to: number };
  const all: Held[] = [];
  const open = new Map<number, Held>();
  for (const step of act) {
    if (step.t === 'a') {
      // Refunded and taken again at the same level: it never left.
      const before = all.findLast(({ node, set, to }) => node === step.n && set === step.set && to === step.lv - 1);
      const held = before ?? { node: step.n, set: step.set, from: step.lv, to: LAST };
      held.to = LAST;
      if (!before) all.push(held);
      open.set(step.n, held);
    } else for (const [node] of step.nodes) {
      const held = open.get(node);
      if (held) held.to = step.lv - 1;
      open.delete(node);
    }
  }
  const changes = act.flatMap((step) => (step.t === 'r' ? (step.change ?? []).map(([node, , stats]) => ({ node, level: step.lv, stat: stats[0] })) : []));
  return all.filter(({ from, to }) => to >= from).map(({ node, set, from, to }) => {
    const [name, stats] = info[node] ?? ['', []];
    const later = changes.find((change) => change.node === node && change.level > from && change.level <= to);
    const text = [
      // The file can name the node but not the attribute you pick on it.
      name.startsWith('Attribute') && `Take ${stats[0]}.${later ? ` From level ${later.level}: ${later.stat}.` : ''}`,
      // The format knows two weapon sets. A Master at Arms has three.
      set === 3 && 'For weapon set III.',
    ].filter(Boolean).join(' ');
    return { id: PLANNER.passives[node], level_interval: [from, to], ...(set === 1 || set === 2 ? { weapon_set: set } : {}), ...(text && { additional_text: clean(text) }) };
  });
}

/** The ascendancy picks, with the small passives on the way. Two points per trial. */
export function ascendancyPassives(build: Build): Passive[] {
  const { start, nodes } = TREES[build.id];
  const have = new Set([start]);
  return build.asc.flatMap(([, , take], row) => {
    // "Skill Speed → Lucid Dreaming: Choice of Power": the last part is the notable, and after a colon what to choose on it.
    const wanted = straight(take.split('→').at(-1)!.trim());
    const isIt = (key: string) => wanted === nodes[key][0] || wanted.startsWith(`${nodes[key][0]}: `);
    const came = new Map<string, string | null>([...have].map((key) => [key, null]));
    for (const key of came.keys()) {
      if (!have.has(key) && isIt(key)) {
        const path: string[] = [];
        for (let at: string | null = key; at && !have.has(at); at = came.get(at)!) path.unshift(at);
        path.forEach((at) => have.add(at));
        return path.map((at): Passive => ({ id: nodes[at][1], level_interval: [ASCEND_BY[row], LAST], ...(at === key && wanted !== nodes[key][0] && { additional_text: clean(take) }) }));
      }
      for (const next of nodes[key][2]) if (!came.has(next)) came.set(next, key);
    }
    // No notable, but small passives by name ("The 10 Spirit and movement speed passives"): the ones next to the start.
    const small = nodes[start][2].filter((key) => !have.has(key) && wanted.toLowerCase().includes(nodes[key][0].toLowerCase()));
    small.forEach((key) => have.add(key));
    return small.map((key): Passive => ({ id: nodes[key][1], level_interval: [ASCEND_BY[row], LAST] }));
  });
}

const levelsOf = (stage: Stage, from = 1): Levels => [Math.max(stage.from, from), Math.min(stage.to, LAST)];

/** Joins an entry to the one before it when only the level changed. */
function joined<T extends { level_interval: Levels }>(entries: T[]): T[] {
  const out: T[] = [];
  const key = ({ level_interval: _, ...rest }: T) => JSON.stringify(rest);
  for (const entry of entries) {
    const before = out.find((other) => other.level_interval[1] === entry.level_interval[0] - 1 && key(other) === key(entry));
    if (before) before.level_interval = [before.level_interval[0], entry.level_interval[1]];
    else out.push(entry);
  }
  return out;
}

function skills(build: Build): Gem[] {
  return joined(build.stages.flatMap((stage) => {
    const list = build.loadout[stage.id];
    return list.flatMap(({ s, sup, set, tip }): Gem[] => {
      const [id, , meta] = GEMS[s] ?? [];
      const level_interval = levelsOf(stage, build.skills[s].lv);
      if (level_interval[0] > level_interval[1]) return [];
      // A gem that sits inside a meta gem gets that one's supports.
      const holder = sup.length ? undefined : list.find((other) => GEMS[other.s]?.[2] && tip?.includes(`inside ${other.s}`));
      const support_skills = (holder?.sup ?? sup).flatMap((name) => GEMS[name]?.[1] ?? []);
      const notes = [set && `Weapon set ${set}.`, tip];
      if (!meta) return id ? [entry(id, notes)] : [];
      // The game can't show gems that hold other gems yet. So list what goes inside, unless it has its own line.
      return Object.keys(GEMS).filter((name) => name !== s && GEMS[name][0] && !GEMS[name][2] && new RegExp(`\\b${name}\\b`).test(tip ?? '') && !list.some((other) => other.s === name))
        .map((name) => entry(GEMS[name][0]!, [`Goes inside ${s}.`, tip]));
      function entry(gem: string, text: (string | undefined | false)[]): Gem {
        const additional_text = clean(text.filter(Boolean).join(' '));
        return { id: gem, level_interval, ...(additional_text && { additional_text }), ...(support_skills.length && { support_skills }) };
      }
    });
  }));
}

const PARTS: [RegExp, [id: string, x?: number][]][] = [
  [/helmet/, [['Helm1']]], [/body/, [['BodyArmour1']]], [/gloves/, [['Gloves1']]], [/boots/, [['Boots1']]], [/belt/, [['Belt1']]], [/amulet/, [['Amulet1']]],
  [/ring 1/, [['Ring1']]], [/ring 2/, [['Ring2']]], [/rings/, [['Ring1'], ['Ring2']]],
  [/flask/, [['Flask1', 0]]], [/charm/, [['Flask1', 2]]],
];
/** Slots of the game for a row of the Gear tab, such as "Helmet, gloves" or "Set II: 2 daggers". Empty for rows without a slot, such as jewels. */
export function slotsFor(label: string): [id: string, x?: number][] {
  const text = label.toLowerCase();
  if (/jewel|rune/.test(text)) return [];
  const worn = PARTS.filter(([part]) => part.test(text)).flatMap(([, slots]) => slots);
  if (worn.length) return worn;
  // Weapon sets are Weapon1 and Offhand1, Weapon2 and Offhand2, and so on.
  const set = /set iii/.test(text) ? 3 : /set ii/.test(text) ? 2 : 1;
  if (/off hand|other hand|quiver|focus|buckler|shrine sceptre/.test(text)) return [[`Offhand${set}`]];
  return /two daggers|two 2h|2 daggers|×2|\+ targe/.test(text) ? [[`Weapon${set}`], [`Offhand${set}`]] : [[`Weapon${set}`]];
}

const gear = (build: Build): Slot[] => joined(build.stages.flatMap((stage) => Object.entries(build.gear[stage.id].slots).flatMap(([label, stats]) =>
  slotsFor(label).map(([inventory_id, slot_x]): Slot => ({
    inventory_id, ...(slot_x !== undefined && { slot_x }), level_interval: levelsOf(stage), additional_text: clean(`${label}\n${stats.map((stat, i) => `${i + 1}. ${stat}`).join('\n')}`),
  })))));

export const plannerFile = (build: Build, path: PathData, link: string, author: string): PlannerFile => ({
  name: `${build.name} ${build.ascendancy}`,
  author, link,
  description: `Level 1 to 100, step by step. The full guide is at ${link}`,
  ascendancy: TREES[build.id].id,
  passives: [...passives(path), ...ascendancyPassives(build)],
  skills: skills(build),
  inventory_slots: gear(build),
});
