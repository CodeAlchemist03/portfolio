import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { site } from '@/data/site';

const font = (file: string) => readFile(join(process.cwd(), 'src/assets/fonts', file));

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

/**
 * Shared social card in the site's paper-and-ink style, used by both
 * opengraph-image and twitter-image so the two never drift apart.
 */
export async function renderOgImage() {
  const [black, bold] = await Promise.all([font('Outfit-Black.ttf'), font('Outfit-Bold.ttf')]);
  const chip = (text: string, bg: string, shadow: string) => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        padding: '12px 20px',
        border: '3px solid #111',
        borderRadius: 16,
        backgroundColor: bg,
        boxShadow: `6px 6px 0 0 ${shadow}`,
        fontSize: 25,
        whiteSpace: 'nowrap',
        fontWeight: 700,
        color: '#111',
      }}
    >
      {text}
    </div>
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          backgroundColor: '#F7F6F0',
          backgroundImage:
            'linear-gradient(to right, rgba(17,17,17,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,17,17,0.06) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
          fontFamily: 'Outfit',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          <svg viewBox="0 0 100 100" width="96" height="96">
            <rect x="12" y="12" width="84" height="84" rx="20" fill="#F59E0B" />
            <rect x="4" y="4" width="84" height="84" rx="20" fill="#111111" />
            <path
              d="M55 31C55 25 48 21 40 21C31 21 25 26 25 33C25 47 55 43 55 58C55 66 48 71 39 71C30 71 24 67 23 60"
              fill="none"
              stroke="#F7F6F0"
              strokeWidth="11"
              strokeLinecap="round"
            />
            <rect x="63" y="53" width="13" height="18" rx="2" fill="#F59E0B" />
          </svg>
          <div style={{ display: 'flex', fontSize: 30, fontWeight: 700, color: '#6b7280', letterSpacing: 3 }}>
            {site.location.toUpperCase()}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 136, fontWeight: 900, color: '#000', letterSpacing: -5, lineHeight: 1 }}>
            SUMIT CHAVDA
          </div>
          <div style={{ display: 'flex', fontSize: 40, fontWeight: 700, color: '#374151', marginTop: 22 }}>
            {site.headline}
          </div>
          <div style={{ display: 'flex', fontSize: 32, fontWeight: 700, color: '#B45309', marginTop: 10 }}>
            Founder, LeelaRam Technologies
          </div>
        </div>

        <div style={{ display: 'flex', gap: 22 }}>
          {chip('Upfront · Google Play', '#FEF3C7', '#7C3AED')}
          {chip('SellRank · Shopify App Store', '#FFFFFF', '#F59E0B')}
          {chip('IEEE IGARSS 2025', '#DBEAFE', '#111')}
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: 'Outfit', data: black, weight: 900, style: 'normal' },
        { name: 'Outfit', data: bold, weight: 700, style: 'normal' },
      ],
    },
  );
}
