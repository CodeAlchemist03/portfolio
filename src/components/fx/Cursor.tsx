'use client';

import { useEffect, useRef } from 'react';

/* Amber ring that trails the mouse and swells over anything clickable, plus a
   soft glow that drifts after it. Desktop pointers only; off for reduced motion. */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || calm) return;

    document.documentElement.classList.add('has-cursor');
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x, ry = y, gx = x, gy = y;
    let raf = 0;
    let shown = false;

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!shown) {
        shown = true;
        ring.current?.classList.add('is-on');
        dot.current?.classList.add('is-on');
        glow.current?.classList.add('is-on');
      }
      const hit = (e.target as Element | null)?.closest('a, button, summary, input, textarea, [data-cursor]');
      ring.current?.classList.toggle('is-hover', !!hit);
    };
    const onLeave = () => {
      shown = false;
      ring.current?.classList.remove('is-on');
      dot.current?.classList.remove('is-on');
      glow.current?.classList.remove('is-on');
    };
    const onDown = () => ring.current?.classList.add('is-down');
    const onUp = () => ring.current?.classList.remove('is-down');

    // Animate only while the ring or glow is still catching up; the loop
    // stops when the mouse is still, so an idle page does no work.
    const tick = () => {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      gx += (x - gx) * 0.06;
      gy += (y - gy) * 0.06;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (glow.current) glow.current.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
      const settled = Math.abs(x - rx) + Math.abs(y - ry) + Math.abs(x - gx) + Math.abs(y - gy) < 0.5;
      raf = settled ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', wake, { passive: true });

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', wake);
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <>
      <div ref={glow} className="cursor-glow" aria-hidden />
      <div ref={ring} className="cursor-ring" aria-hidden />
      <div ref={dot} className="cursor-dot" aria-hidden />
    </>
  );
}
