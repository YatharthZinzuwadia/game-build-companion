// The picture that Discord, Reddit and others show under a link to the site. Colours follow globals.css.
import { ImageResponse } from 'next/og';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PATCH, SITE_NAME } from './site';

export const SHARE_SIZE = { width: 1200, height: 630 };

// Full paths, so that the build doesn't pack the whole project next to the images.
const fonts = [
  { name: 'Display', weight: 600 as const, data: readFileSync(join(process.cwd(), 'src/fonts/BarlowSemiCondensed-SemiBold.ttf')) },
  { name: 'Body', weight: 500 as const, data: readFileSync(join(process.cwd(), 'src/fonts/Barlow-Medium.ttf')) },
];
const svg = (text: string) => `data:image/svg+xml;base64,${Buffer.from(text).toString('base64')}`;
const logo = svg(readFileSync(join(process.cwd(), 'src/app/icon.svg'), 'utf8'));
const emblems = readFileSync(join(process.cwd(), 'public/emblems.svg'), 'utf8');

/** One class emblem as a picture of its own: this renderer can't use a <symbol> from another file. */
function emblem(cls: string, color: string) {
  const inside = emblems.match(new RegExp(`<symbol id="${cls}" viewBox="([^"]+)">(.*?)</symbol>`, 's'));
  return inside && svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${inside[1]}">${inside[2].replaceAll('currentColor', color)}</svg>`);
}

type Card = { /** Small line on top. */ label?: string; title: string; /** What the page holds. */ sub: string; /** The build's accent. */ color?: string; /** Class id, for its emblem. */ cls?: string };

export function shareImage({ label = 'Path of Exile 2', title, sub, color = '#c2a672', cls }: Card) {
  const picture = cls && emblem(cls, color);
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', padding: 24, background: 'linear-gradient(135deg, #1b2724 0%, #0d1211 65%)', color: '#ebe6d8', fontFamily: 'Body' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '36px 48px', border: '2px solid #8d7a54' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, fontSize: 36 }}>
            <img src={logo} width={64} height={64} alt="" />
            {SITE_NAME}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 40 }}>
            <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
              <div style={{ fontSize: 38, color }}>{label}</div>
              <div style={{ fontFamily: 'Display', fontSize: title.length > 18 ? 80 : 108, lineHeight: 1.05 }}>{title}</div>
              <div style={{ fontSize: 40, marginTop: 16, color: '#9aa69f' }}>{sub}</div>
            </div>
            {picture && <img src={picture} width={220} height={220} alt="" />}
          </div>
          <div style={{ fontSize: 32, color: '#9aa69f' }}>{`Patch ${PATCH}`}</div>
        </div>
      </div>
    ),
    { ...SHARE_SIZE, fonts },
  );
}
