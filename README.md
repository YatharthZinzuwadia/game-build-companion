# PoE2 build companion

By [Yatharth Zinzuwadia (yoKi)](https://github.com/YatharthZinzuwadia). Live at https://game-build-companion.vercel.app

Step-by-step Path of Exile 2 guides: pick a build, set your level, see what to do next.
Next.js, with every page pre-built. Needs Node 22.18 or newer.

- **Run:** `npm install`, then `npm run dev` and open http://localhost:3000
- **Deploy:** import the repo on Vercel; no settings needed. Elsewhere: `npm run build`, `npm start`, and set `SITE_URL` to the public address.
- **Edit:** one file per build in `src/data/builds/`. The passive tree and class data are generated.
- **Check:** `npm run check`, `npm test`, `npm run typecheck`
- **Claude Code:** instructions are in `CLAUDE.md`; `/patch-check` looks for game changes.

## Where things are
| Folder | What it holds |
|---|---|
| `src/app/poe2/` | One folder per page. The folder path is the address: `poe2/campaign/` is `/poe2/campaign` |
| `src/app/page.tsx` | The home page |
| `src/components/` | Parts of pages. `tabs/` has one file per tab of a build guide |
| `src/lib/` | Logic without any layout. `routes.ts` has every address, `site.ts` the site name, patch number and credits |
| `src/data/` | The guide itself, all for Path of Exile 2: text, numbers and their sources |
| `tools/`, `tests/` | Scripts that rebuild and check the data, and the tests |

- **After a game patch:** follow `docs/updating.md`
- **New build:** follow "Add a build" in `docs/data-format.md`
- **New domain:** add it in Vercel, then deploy again. Links and the sitemap follow by themselves
- **Changed address:** edit `src/lib/routes.ts`, rename the folder, and add the old address to the redirects in `next.config.mjs`
- **Second game:** add its pages in `src/app/<game>/`, its addresses in `routes.ts` and its menu in `src/lib/nav.ts`, and put its data in `src/data/<game>/`. Then move `src/app/page.tsx` to `src/app/poe2/`, drop the `/poe2` redirect, and make a new home page that lists the games

Progress is saved per browser, with a backup file on the Progress page. Data is for patch 1.0.1, checked 25 Dec 2026.

Fan-made, not affiliated with Grinding Gear Games. See `THIRD_PARTY_NOTICES.txt`.
