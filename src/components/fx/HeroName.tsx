'use client';

import { useEffect, useRef, useState } from 'react';

/* The surname in several scripts, cycling under the first name. */
const SURNAMES = [
  { text: 'चावडा', code: 'HI', lang: 'hi', cls: 'font-deva' },
  { text: 'CHAVDA', code: 'EN', lang: 'en', cls: 'font-display tracking-[-0.04em]' },
  { text: 'ચાવડા', code: 'GU', lang: 'gu', cls: 'font-guj' },
  { text: 'ЧАВДА', code: 'RU', lang: 'ru', cls: 'font-sans tracking-[-0.03em]' },
] as const;

/* Each hovered letter lights up in one of the accents. */
const LETTER_COLOURS = ['#f43f5e', '#f59e0b', '#7c3aed', '#2563eb', '#10b981'];

export default function HeroName() {
  const wrap = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [speaking, setSpeaking] = useState(false);

  // Cycle the surname every 2.6 s (paused for reduced motion).
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % SURNAMES.length), 2600);
    return () => window.clearInterval(t);
  }, []);

  // Tilt the whole name toward the mouse while it is over the hero.
  useEffect(() => {
    const el = wrap.current;
    const area = el?.closest('header');
    if (!el || !area) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      const clamp = (v: number) => Math.max(-1, Math.min(1, v));
      el.style.transform = `perspective(1000px) rotateX(${(-clamp(dy) * 10).toFixed(2)}deg) rotateY(${(clamp(dx) * 10).toFixed(2)}deg)`;
    };
    const onLeave = () => {
      el.style.transform = 'perspective(1000px)';
    };
    area.addEventListener('pointermove', onMove as EventListener);
    area.addEventListener('pointerleave', onLeave);
    return () => {
      area.removeEventListener('pointermove', onMove as EventListener);
      area.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  // Say the name aloud with the browser's own voice.
  const speak = () => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance('Sumit Chavda');
    u.lang = 'en-IN';
    u.rate = 0.9;
    u.onstart = () => setSpeaking(true);
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(u);
  };

  const s = SURNAMES[i];

  return (
    <div
      ref={wrap}
      className="relative mx-auto flex w-fit flex-col items-center transition-transform duration-100 ease-out select-none"
      style={{ transform: 'perspective(1000px)' }}
    >
      <h1 className="display relative text-[5.2rem] sm:text-[8rem] md:text-[10.5rem]" aria-label="Sumit Chavda">
        {'SUMIT'.split('').map((ch, n) => (
          <span
            key={n}
            className="hero-letter"
            style={{ '--lc': LETTER_COLOURS[n % LETTER_COLOURS.length] } as React.CSSProperties}
            aria-hidden
          >
            {ch}
          </span>
        ))}
        <button
          type="button"
          onClick={speak}
          aria-label="Hear how to say Sumit Chavda"
          title="Hear how to say my name"
          className="absolute -top-1 -right-8 grid h-9 w-9 place-items-center rounded-full border-2 border-black bg-white/95 shadow-[2px_2px_0_0_#111] transition-transform hover:scale-110 active:scale-90 sm:-top-2 sm:-right-11 sm:h-10 sm:w-10"
        >
          {speaking ? (
            <span className="flex h-4 items-end gap-[3px]" aria-hidden>
              <span className="bar bar-1" />
              <span className="bar bar-2" />
              <span className="bar bar-3" />
            </span>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-gray-700" aria-hidden>
              <path d="M11 5 6 9H2v6h4l5 4V5z" />
              <path d="M15.5 8.5a5 5 0 0 1 0 7" />
              <path d="M19 5a10 10 0 0 1 0 14" />
            </svg>
          )}
        </button>
      </h1>

      <div className="relative mt-1 h-[5rem] sm:h-[7rem] md:h-[8.5rem]" aria-hidden>
        <p
          key={s.code}
          lang={s.lang}
          className={`surname-swap text-[4.2rem] leading-[1.15] font-extrabold text-gray-400 sm:text-[6rem] md:text-[7.5rem] ${s.cls}`}
        >
          {s.text}
        </p>
        <span
          key={`${s.code}-badge`}
          className="surname-swap absolute top-3 -right-10 rounded-md border-2 border-black bg-amber-50 px-1.5 py-0.5 text-[10px] font-extrabold text-amber-700 shadow-[2px_2px_0_0_#111] sm:top-6 sm:-right-12"
        >
          {s.code}
        </span>
      </div>
    </div>
  );
}
