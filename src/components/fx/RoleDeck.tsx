'use client';

import { useRef, useState } from 'react';
import { experience } from '@/data/experience';

const FINISHES = ['liquid-charcoal', 'liquid-blue', 'liquid-emerald', 'liquid-gold'];

/* A swipeable stack of "ID cards", one per role. Drag or tap the top card to
   send it to the back; the dots jump straight to a card. */
export default function RoleDeck() {
  const [order, setOrder] = useState(() => experience.map((_, i) => i));
  const [dx, setDx] = useState(0);
  const start = useRef<number | null>(null);
  const moved = useRef(false);

  const next = () => setOrder((o) => [...o.slice(1), o[0]]);
  const goTo = (i: number) =>
    setOrder((o) => {
      const at = o.indexOf(i);
      return [...o.slice(at), ...o.slice(0, at)];
    });

  const onDown = (e: React.PointerEvent) => {
    start.current = e.clientX;
    moved.current = false;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (start.current === null) return;
    const d = e.clientX - start.current;
    if (Math.abs(d) > 4) moved.current = true;
    setDx(d);
  };
  const onUp = () => {
    if (start.current === null) return;
    if (!moved.current || Math.abs(dx) > 70) next();
    start.current = null;
    setDx(0);
  };

  return (
    <div className="mx-auto mb-14 flex flex-col items-center">
      <div className="relative h-[232px] w-full max-w-[380px]" style={{ perspective: '1200px' }}>
        {order.map((roleIndex, depth) => {
          const role = experience[roleIndex];
          const top = depth === 0;
          const style: React.CSSProperties = top
            ? { transform: `translateX(${dx}px) rotate(${dx / 18}deg)`, zIndex: 10, transition: dx ? 'none' : undefined }
            : {
                // Fan the cards behind out to alternating sides.
                transform: `translate3d(${(depth % 2 ? -1 : 1) * depth * 22}px, ${depth * 8}px, ${-depth * 70}px) rotate(${(depth % 2 ? -1 : 1) * depth * 4}deg)`,
                zIndex: 10 - depth,
                opacity: depth > 2 ? 0 : 1,
              };
          return (
            <div
              key={role.company}
              className={`id-card ${FINISHES[roleIndex % FINISHES.length]} absolute inset-0 ${top ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'}`}
              style={style}
              onPointerDown={top ? onDown : undefined}
              onPointerMove={top ? onMove : undefined}
              onPointerUp={top ? onUp : undefined}
              onPointerCancel={top ? onUp : undefined}
              data-cursor
              role={top ? 'button' : undefined}
              tabIndex={top ? 0 : -1}
              onKeyDown={top ? (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), next()) : undefined}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.14em] uppercase opacity-75">
                    {role.current ? 'Current role' : 'Previous role'}
                  </p>
                  <p className="mt-1 font-display text-lg leading-tight font-black">{role.company}</p>
                </div>
                <span className="hologram" aria-hidden />
              </div>
              {top && <span className="sr-only">Press to show the next role.</span>}
              <div className="flex items-center justify-between gap-3">
                <span className="emv-chip" aria-hidden />
                <div className="text-right">
                  <p className="text-[10px] font-bold tracking-[0.14em] uppercase opacity-75">Dates</p>
                  <p className="mt-0.5 text-[12.5px] font-extrabold">{role.dates}</p>
                </div>
              </div>
              <div className="flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[10px] font-bold tracking-[0.14em] uppercase opacity-75">Role</p>
                  <p className="mt-0.5 truncate font-display text-[15px] font-black">{role.role}</p>
                </div>
                {role.location && (
                  <p className="flex shrink-0 items-center gap-1 text-[12px] font-bold opacity-90">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5" aria-hidden>
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {role.location.split(',')[0]}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex items-center gap-2" role="tablist" aria-label="Roles">
        {experience.map((r, i) => (
          <button
            key={r.company}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show ${r.company}`}
            aria-selected={order[0] === i}
            role="tab"
            className="grid h-6 min-w-6 place-items-center"
          >
            <span
              className={`block h-2.5 rounded-full border-2 border-black transition-all ${order[0] === i ? 'w-7 bg-amber-400' : 'w-2.5 bg-white'}`}
            />
          </button>
        ))}
      </div>
      <p className="mt-3 text-[12px] font-semibold text-gray-500">Swipe or tap the card to flip through roles</p>
    </div>
  );
}
