'use client';

import Image from 'next/image';
import { useState } from 'react';

export type Shot = { src: string; title: string; caption: string; w: number; h: number };

/* Screenshot gallery in a browser frame: tabs switch between desktop and
   phone shots, thumbnails pick a screen, and the caption explains it. */
export default function ShotGallery({ desktop, mobile }: { desktop: Shot[]; mobile: Shot[] }) {
  const [mode, setMode] = useState<'desktop' | 'mobile'>('desktop');
  const [i, setI] = useState(0);
  const list = mode === 'desktop' ? desktop : mobile;
  const shot = list[Math.min(i, list.length - 1)];

  return (
    <div>
      <div className="mb-6 flex justify-center gap-2" role="tablist" aria-label="Screen size">
        {(['desktop', 'mobile'] as const).map((m) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={mode === m}
            onClick={() => {
              setMode(m);
              setI(0);
            }}
            className={`btn px-4 py-2 text-[13px] ${mode === m ? 'bg-black text-white' : 'bg-white text-black'}`}
          >
            {m === 'desktop' ? 'Desktop' : 'Phone'}
          </button>
        ))}
      </div>

      <div className={`grid items-start gap-6 ${mode === 'desktop' ? 'lg:grid-cols-[1fr_15rem]' : 'md:grid-cols-[18rem_1fr]'}`}>
        {/* Framed screen */}
        <figure className={`shot-frame ${mode === 'mobile' ? 'mx-auto w-[min(100%,18rem)] rounded-[2rem]' : ''}`}>
          {mode === 'desktop' ? (
            <div className="flex items-center gap-1.5 border-b-2 border-black bg-gray-100 px-3 py-2" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span className="ml-3 truncate rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-gray-600">
                lucirajewelry.com
              </span>
            </div>
          ) : (
            <div className="mx-auto my-2 h-1.5 w-16 rounded-full bg-gray-300" aria-hidden />
          )}
          <div key={shot.src} className="shot-swap relative overflow-hidden bg-white">
            <Image
              src={shot.src}
              alt={`${shot.title}: ${shot.caption}`}
              width={shot.w}
              height={shot.h}
              sizes={mode === 'desktop' ? '(max-width: 1024px) 100vw, 760px' : '288px'}
              className="h-auto w-full"
            />
          </div>
          <figcaption className="border-t-2 border-black bg-white px-4 py-3">
            <span className="block font-display text-[15px] font-black text-black">{shot.title}</span>
            <span className="mt-0.5 block text-[13px] leading-relaxed text-gray-700">{shot.caption}</span>
          </figcaption>
        </figure>

        {/* Thumbnails */}
        <ul className={`grid gap-3 ${mode === 'desktop' ? 'grid-cols-3 lg:grid-cols-1' : 'grid-cols-3 md:grid-cols-1 md:self-center'}`}>
          {list.map((s, n) => (
            <li key={s.src}>
              <button
                type="button"
                onClick={() => setI(n)}
                aria-pressed={n === i}
                className={`w-full rounded-xl border-2 p-2 text-left transition-all ${
                  n === i ? 'border-black bg-amber-50 shadow-[3px_3px_0_0_#f59e0b]' : 'border-black/15 bg-white hover:border-black/50'
                }`}
              >
                <span className="block text-[12.5px] font-extrabold text-black">{s.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
