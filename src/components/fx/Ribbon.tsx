'use client';

import { useRef } from 'react';
import { ribbon } from '@/data/site';

/* The skills ribbon: one long line of text flowing along a wave behind the
   name. It pauses while the mouse is over it. */
export default function Ribbon() {
  const svg = useRef<SVGSVGElement>(null);
  const line = Array.from({ length: 3 }, () => ribbon.join('  /  ')).join('  /  ');
  return (
    <svg
      ref={svg}
      onMouseEnter={() => svg.current?.pauseAnimations()}
      onMouseLeave={() => svg.current?.unpauseAnimations()}
      className="absolute inset-x-0 top-[45%] z-0 hidden h-[260px] w-full -translate-y-1/2 select-none md:top-1/2 md:block"
      viewBox="0 0 1440 260"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <path id="ribbon-path" d="M-40 60 C 260 260, 520 230, 720 120 S 1180 -20, 1480 190" />
      </defs>
      {/* Wide invisible stroke so hovering anywhere near the line pauses it. */}
      <use href="#ribbon-path" stroke="transparent" strokeWidth="34" fill="none" pointerEvents="stroke" />
      <text className="pointer-events-none fill-gray-500 font-mono text-[13px] font-semibold tracking-[0.08em] uppercase">
        <textPath href="#ribbon-path" startOffset="0">
          {line}
          <animate attributeName="startOffset" from="0%" to="-100%" dur="60s" repeatCount="indefinite" />
        </textPath>
      </text>
    </svg>
  );
}
