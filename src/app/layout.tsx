import type { Metadata, Viewport } from 'next';
import { Alegreya_Sans, Alegreya_SC } from 'next/font/google';
import type { ReactNode } from 'react';
import { PreviewProvider } from '@/components/preview';
import { Restored, SaveState } from '@/components/save-state';
import { SiteNav } from '@/components/site-nav';
import { STORAGE_KEY } from '@/lib/progress';
import { AUTHOR, CHECKED, LEAGUE, PATCH, SITE_NAME, SITE_URL, SOURCE_CODE } from '@/lib/site';
import './globals.css';

const body = Alegreya_Sans({ subsets: ['latin'], weight: ['400', '500', '700'], variable: '--font-body' });
const display = Alegreya_SC({ subsets: ['latin'], weight: ['500', '700'], variable: '--font-display' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `Path of Exile 2 build guides and campaign checklist | ${SITE_NAME}`, template: `%s | ${SITE_NAME}` },
  description: 'Step-by-step Path of Exile 2 build guides: what to do at your level, passive tree order, gems, gear and a campaign checklist.',
  authors: [{ name: AUTHOR.name, url: AUTHOR.url }],
  creator: `${AUTHOR.name} (${AUTHOR.alias})`,
  openGraph: { siteName: SITE_NAME, type: 'website' },
};
export const viewport: Viewport = { themeColor: '#0d1211', colorScheme: 'dark' };

// Pages are pre-built at level 1. When this browser has progress, hide the parts that depend on it
// until the saved level is in place, so a level 41 player never sees level 1 advice flash by.
const hideUntilRestored = `try{localStorage.getItem('${STORAGE_KEY}')&&document.documentElement.classList.add('restoring')}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`} suppressHydrationWarning>
      {/* Browser extensions such as ColorZilla add attributes to body before React starts. That is harmless, so don't report it. */}
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: hideUntilRestored }} />
        <a className="skip" href="#content">Skip to content</a>
        <SiteNav />
        <PreviewProvider><div id="content">{children}</div></PreviewProvider>
        <footer className="wrap muted">
          <p className="credit">Made by <a href={AUTHOR.url} target="_blank" rel="author noopener">{AUTHOR.name} ({AUTHOR.alias})</a> · <a href={SOURCE_CODE} target="_blank" rel="noopener">Source code on GitHub</a> · Class emblems from <a href="https://game-icons.net" target="_blank" rel="noopener">game-icons.net</a> (<a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="license noopener">CC BY 3.0</a>)</p>
          Patch {PATCH} · {LEAGUE} · checked {CHECKED} · <SaveState /> · This product isn’t affiliated with or endorsed by Grinding Gear Games in any way.
        </footer>
        <Restored />
      </body>
    </html>
  );
}
