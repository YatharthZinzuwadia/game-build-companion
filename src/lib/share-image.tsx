// The picture that Discord, Reddit and others show under a link to the site.
import { ImageResponse } from 'next/og';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PATCH, SITE_NAME } from './site';

export const SHARE_SIZE = { width: 1200, height: 630 };

// Full paths, so that the build doesn't pack the whole project next to the images.
const fonts = [
  { name: 'Barlow Condensed', weight: 500 as const, data: readFileSync(join(process.cwd(), 'src/fonts/BarlowCondensed-Medium.ttf')) },
  { name: 'Barlow Condensed', weight: 600 as const, data: readFileSync(join(process.cwd(), 'src/fonts/BarlowCondensed-SemiBold.ttf')) },
];
const logo = `data:image/svg+xml;base64,${readFileSync(join(process.cwd(), 'src/app/icon.svg')).toString('base64')}`;

/** label = small line on top, title = large, sub = what the page holds, color = the build's accent. */
export function shareImage({ label = 'Path of Exile 2', title, sub, color = '#e6a552' }: { label?: string; title: string; sub: string; color?: string }) {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px', background: 'linear-gradient(135deg, #1c2029 0%, #0c0e12 60%)', borderLeft: `16px solid ${color}`, color: '#eceff5', fontFamily: 'Barlow Condensed', fontWeight: 500 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 22, fontSize: 38 }}>
          <img src={logo} width={68} height={68} alt="" />
          {SITE_NAME}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 40, color }}>{label}</div>
          <div style={{ fontSize: title.length > 26 ? 88 : 116, fontWeight: 600, lineHeight: 1.05 }}>{title}</div>
          <div style={{ fontSize: 42, marginTop: 20, color: '#aab2c2' }}>{sub}</div>
        </div>
        <div style={{ fontSize: 34, color: '#aab2c2' }}>{`Patch ${PATCH}`}</div>
      </div>
    ),
    { ...SHARE_SIZE, fonts },
  );
}
