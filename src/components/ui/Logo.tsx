/* The mark: an "S" followed by a blinking terminal cursor, on an ink tile
   with the site's hard amber shadow. The S is the person, the cursor is the
   habit: always building, always shipping. */
export default function Logo({ className = 'h-11 w-11', blink = true }: { className?: string; blink?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Sumit Chavda logo">
      <rect x="12" y="12" width="84" height="84" rx="20" fill="#F59E0B" />
      <rect x="4" y="4" width="84" height="84" rx="20" fill="#111111" />
      <path
        d="M55 31C55 25 48 21 40 21C31 21 25 26 25 33C25 47 55 43 55 58C55 66 48 71 39 71C30 71 24 67 23 60"
        fill="none"
        stroke="#F7F6F0"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <rect x="63" y="53" width="13" height="18" rx="2" fill="#F59E0B" className={blink ? 'logo-cursor' : undefined} />
    </svg>
  );
}
