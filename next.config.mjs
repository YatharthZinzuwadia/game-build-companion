// Pages that had an address without /poe2 until 28 Dec 2026. Shared links and search results still use those.
const MOVED = ['campaign', 'areas', 'builds', 'classes', 'farming', 'crafting', 'tier-list', 'permanent-buffs', 'vendor-search', 'progress'];

/** @type {import('next').NextConfig} */
export default {
  poweredByHeader: false,
  // CLAUDE.md holds the instructions here, so `next dev` shouldn't add an AGENTS.md. Both lines are needed.
  agentRules: false,
  experimental: { agentUpgrade: false },
  redirects: async () => [
    // Two rules, because on Vercel one with ":path*" sends "/campaign" to "/poe2/campaign/" first, an extra stop.
    ...MOVED.flatMap((page) => ['', '/:path+'].map((rest) => ({ source: `/${page}${rest}`, destination: `/poe2/${page}${rest}`, permanent: true }))),
    // Not permanent: with a second game, src/app/page.tsx moves to src/app/poe2/ and "/" becomes a list of games.
    { source: '/poe2', destination: '/', permanent: false },
  ],
};
