// Page facts for search engines (schema.org). FAQ and HowTo markup is left out on purpose: Google no longer shows either.
import { AUTHOR, CHECKED, SITE_NAME, SITE_URL } from '@/lib/site';

/** "<" is escaped so that no text can close the script tag. */
function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c') }} />;
}

const author = { '@type': 'Person', name: AUTHOR.name, alternateName: AUTHOR.alias, url: AUTHOR.url };

/** Tells Google the name to show above results. Home page only. */
export const SiteLd = () => <JsonLd data={{ '@type': 'WebSite', name: SITE_NAME, alternateName: ['Path of Exile 2 build companion', 'Game build companion'], url: `${SITE_URL}/`, author }} />;

/** Replaces the address in a search result with "Areas › Clearfell". Links to a part of a page have no address of their own, so they are skipped. */
export function CrumbsLd({ trail, here }: { trail: [href: string, label: string][]; here: string }) {
  const pages = trail.filter(([href]) => !href.includes('#'));
  const items = [['/', 'Home'], ...pages].map(([href, name]) => ({ name, item: SITE_URL + href }));
  return <JsonLd data={{ '@type': 'BreadcrumbList', itemListElement: [...items, { name: here }].map((item, i) => ({ '@type': 'ListItem', position: i + 1, ...item })) }} />;
}

/** Who wrote a build guide and when it was last checked. */
export function GuideLd({ headline, description, path }: { headline: string; description: string; path: string }) {
  // Noon, so that no time zone turns the date into the day before.
  const dateModified = new Date(`${CHECKED} 12:00 UTC`).toISOString();
  return <JsonLd data={{ '@type': 'Article', headline, description, url: SITE_URL + path, image: `${SITE_URL}${path}/opengraph-image`, dateModified, author }} />;
}
