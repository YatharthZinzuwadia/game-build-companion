import type { Metadata, Viewport } from 'next';
import { Barlow, Barlow_Semi_Condensed } from 'next/font/google';
import type { ReactNode } from 'react';
import { CharacterBar } from '@/components/character-bar';
import { ThemeSync } from '@/components/display';
import { PreviewProvider } from '@/components/preview';
import { Restored, SaveState } from '@/components/save-state';
import { SiteNav } from '@/components/site-nav';
import { Toaster } from '@/components/toast';
import { BUILD_SUMMARIES } from '@/data/builds';
import { STORAGE_KEY } from '@/lib/progress';
import { AUTHOR, CHECKED, LEAGUE, PATCH, SITE_NAME, SITE_URL, SOURCE_CODE } from '@/lib/site';
import { THEME_COLOR, THEME_SCRIPT } from '@/lib/theme';
import './globals.css';

const body = Barlow({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-body' });
const display = Barlow_Semi_Condensed({ subsets: ['latin'], weight: ['600'], variable: '--font-display' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `Path of Exile 2 build guides and campaign checklist | ${SITE_NAME}`, template: `%s | ${SITE_NAME}` },
  description: 'Step-by-step Path of Exile 2 build guides: what to do at your level, passive tree order, gems, gear and a campaign checklist.',
  authors: [{ name: AUTHOR.name, url: AUTHOR.url }],
  creator: `${AUTHOR.name} (${AUTHOR.alias})`,
  openGraph: { siteName: SITE_NAME, type: 'website' },
};
export const viewport: Viewport = { themeColor: THEME_COLOR.dark, colorScheme: 'dark light' };

// Pages are pre-built at level 1. When this browser has progress, hide the parts that depend on it
// until the saved level is in place, so a level 41 player never sees level 1 advice flash by.
// has-character keeps room for the bar with your character.
const hideUntilRestored = `try{const p=localStorage.getItem('${STORAGE_KEY}'),c=document.documentElement.classList;p&&c.add('restoring');/"build":"/.test(p)&&c.add('has-character')}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`} suppressHydrationWarning>
      {/* Browser extensions such as ColorZilla add attributes to body before React starts. That is harmless, so don't report it. */}
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: `${THEME_SCRIPT}${hideUntilRestored}` }} />
        <a className="skip" href="#content">Skip to content</a>
        <SiteNav />
        <CharacterBar builds={BUILD_SUMMARIES} />
        <PreviewProvider><div id="content">{children}</div></PreviewProvider>
        <footer className="wrap muted">
          <p className="credit">Made by <a href={AUTHOR.url} target="_blank" rel="author noopener">{AUTHOR.name} ({AUTHOR.alias})</a> · <a href={SOURCE_CODE} target="_blank" rel="noopener">Source code on GitHub</a> · Class emblems from <a href="https://game-icons.net" target="_blank" rel="noopener">game-icons.net</a> (<a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="license noopener">CC BY 3.0</a>)</p>
          Patch {PATCH} · {LEAGUE} · checked {CHECKED} · <SaveState /> · This product isn’t affiliated with or endorsed by Grinding Gear Games in any way.
        </footer>
        <ThemeSync />
        <Toaster />
        <Restored />
      </body>
    </html>
  );
}
