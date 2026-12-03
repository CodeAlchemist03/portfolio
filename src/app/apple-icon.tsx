import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

/** Home-screen icon for iOS (which ignores SVG favicons): the same mark. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', backgroundColor: '#F7F6F0' }}>
        <svg viewBox="0 0 100 100" width="180" height="180">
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
      </div>
    ),
    size,
  );
}
