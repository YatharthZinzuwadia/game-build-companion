# PoE2 build companion

Live at https://game-build-companion.vercel.app (Vercel builds every push to main). Repository: `YatharthZinzuwadia/game-build-companion`.

A web app that shows a Path of Exile 2 player what to do at their current level.
It has pages for all classes and ascendancies, and full guides for eleven builds, at least one per class:
Duelist (Eviscerate, Master at Arms), Monk (Poisonburst Arrow and Whirling Blades, both Acolyte of Chayula),
Druid (Sunder Totem, Shaman), Ranger (Ice Shot, Deadeye), Mercenary (Incendiary Shot, Gemling Legionnaire), Shadow (Gas Arrow, Infiltrator), Warrior (Sunder, Titan), Witch (Spectre Minions, Infernalist), Sorceress (Spark Comet, Stormweaver) and Huntress (Tamed Beast, Spirit Walker).
Data is for patch 1.0.1, checked 25 Dec 2026.

The owner is new to the game and plays on weekends. Build priorities: power first, beginner-friendly second, looks third.

## Stack
Next.js (App Router), React, TypeScript. Every page is pre-built; there is no server code yet.
Accounts and a database are planned: they go in this repo, behind `src/lib/progress-store.ts`.
Local imports in files that `tools/` or `tests/` load need the `.ts` ending, because Node runs them directly.

## Map
- `src/app/`: the home page and `poe2/`, which holds every other page: `builds/[build]/[tab]`, `classes/[cls]/[asc]`, `campaign/[act]`, `areas/[area]`, `tier-list`, `permanent-buffs`, `vendor-search`, `farming`, `crafting`, `progress`; `globals.css` is all styling, with the colours of the dark and light theme at the top, fonts are set in `layout.tsx`
- `src/components/`: `build-shell` (header), `build-context` (state shared by tabs), `acts` (campaign timeline), `search` (Ctrl+K), `rankings` (tier board, class verdicts), `menu` (window over the page), `character-bar` (open character on every page), `toast` (short messages), `in-game` (build file and loot filter cards), `tabs/` (one file per tab)
- `src/lib/`: logic without UI: `routes` (every address; build links from it, never write them out), `guide`, `passives`, `draw-tree`, `progress`, `profiles` (profiles, backup codes), `timeline` (campaign route, next step), `bosses` (tips), `search`, `vendor-search`, `planner` (build file for the game's own Build Planner), `nav` (site menu, list of games), `types`; `site.ts` has the patch number, `seo.ts` the search titles and descriptions, `share-image.tsx` the link preview pictures
- `src/data/builds/`, `found/` (answers for found items), `extras/` (own loot orders): one file per build. `campaign`, `where` (locations), `loot` (orders for items), `how` (steps for each task, quest items), `activities` (what to do per area), `crafting` (jewels, spares, weapon steps), `boss-damage` (resistance per boss), `supports`, `compare`, `rankings` (tiers, best build per class), `classes` sit next to it
- `src/data/*.json`, `src/data/paths/`, `src/data/previews/`: generated. Never edit by hand
- `tools/generate.py`, `tools/trees.txt`: rebuild the generated data; `tools/previews.py`: rebuild the preview cards

## Commands
- Run: `npm run dev`
- Check data: `npm run check` (after any change in `src/data/`)
- Logic and types: `npm test`, `npm run typecheck`
- Production build: `npm run build`

## Rules
- Decide build questions yourself from the best sources; don't ask the owner, who is new to the game. Tell them in plain words what changed.
- Never invent game facts. Names and numbers for passives, gems, items and bosses need a linkable source. If you can't verify one, say so.
- Only use sources for game version 1.0 or later. Early access (0.x) guides are out of date.
- Popular is not the same as strong. Say what kind of evidence a claim rests on.
- Keep saved progress working: don't rename the localStorage key or checklist ids.
- Check layout changes at 400px wide: no horizontal scrolling.
- Comment new functions and non-obvious lines, briefly.
- Keep on-screen text short. Don't add long guides or extra documents.
- Small commits, pushed to main once the checks pass (the owner approved this). Ask before adding a dependency.

## Read when needed
- `docs/data-format.md`: before editing data or adding a build
- `docs/updating.md`: after a game patch
