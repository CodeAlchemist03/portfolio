'use client';

import { useEffect, useState } from 'react';
import { navLinks, site } from '@/data/site';
import { ChevronRight, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon, YouTubeIcon } from './ui/Icons';

/* Live Mumbai time for the clock tile. Renders nothing until mounted so the
   server and client markup match. */
function useMumbaiClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(t);
  }, []);
  if (!now) return null;
  const parts = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    day: 'numeric',
    month: 'short',
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  return {
    time: `${get('hour')}:${get('minute')}`,
    period: get('dayPeriod').toUpperCase(),
    date: `${get('month')} ${get('day')}`,
  };
}

export function Monogram({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const box = size === 'sm' ? 'h-9 w-9 text-sm' : 'h-11 w-11 text-base';
  return (
    <span
      className={`tile ${box} relative bg-white font-display font-black tracking-tighter text-black`}
      aria-hidden
    >
      SC
      <span className="absolute right-1.5 bottom-1 left-1.5 h-[3px] rounded-full bg-amber-400" />
    </span>
  );
}

/* Top bar: monogram and name, a greeting, social buttons, résumé and clock. */
export function TopBar() {
  const clock = useMumbaiClock();
  const socials = [
    { href: site.socials.github, label: 'GitHub', Icon: GitHubIcon },
    { href: site.socials.linkedin, label: 'LinkedIn', Icon: LinkedInIcon },
    { href: site.socials.youtube, label: 'YouTube', Icon: YouTubeIcon },
    { href: `mailto:${site.email}`, label: 'Email', Icon: MailIcon },
  ];

  return (
    <div className="relative z-20 mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 pt-6 md:px-8">
      <div className="flex items-center gap-4 md:gap-8">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Sumit Chavda, back to top">
          <Monogram />
          <span className="hidden leading-tight sm:block">
            <span className="block font-display text-[15px] font-black tracking-tight text-black">
              SUMIT <span className="text-amber-500">CHAVDA</span>
            </span>
            <span className="block text-[9px] font-bold tracking-[0.18em] text-gray-500 uppercase">
              Software Engineer &amp; Founder
            </span>
          </span>
        </a>
        <span className="hidden items-center gap-2 font-display text-2xl font-black text-amber-500 md:flex">
          <span className="inline-block origin-[70%_70%] animate-wave" aria-hidden>
            👋
          </span>
          Namaste!
        </span>
      </div>

      <div className="flex items-center gap-2.5">
        <ul className="hidden items-center gap-1 rounded-xl border-2 border-black bg-white px-2 py-1.5 shadow-[3px_3px_0_0_#111] md:flex">
          {socials.map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-8 w-8 place-items-center rounded-lg text-gray-800 transition-colors hover:bg-amber-100 hover:text-black"
              >
                <Icon />
              </a>
            </li>
          ))}
        </ul>
        <a
          href={site.resume}
          download="Sumit_Chavda_Resume.pdf"
          className="btn bg-amber-500 px-3.5 py-2 text-[13px] text-black"
        >
          <DownloadIcon />
          Résumé
        </a>
        <div
          className="hidden h-[42px] min-w-[104px] items-center gap-2 rounded-xl border-2 border-black bg-white px-3 shadow-[3px_3px_0_0_#111] sm:flex"
          aria-label="Local time in Mumbai"
        >
          {clock ? (
            <>
              <span className="font-display text-xl font-black tracking-tight text-black">{clock.time}</span>
              <span className="border-l border-black/15 pl-2 text-[9px] leading-tight font-bold text-gray-700">
                {clock.period}
                <br />
                <span className="text-amber-600">{clock.date}</span>
              </span>
            </>
          ) : (
            <span className="text-[10px] font-bold text-gray-500">IST</span>
          )}
        </div>
      </div>
    </div>
  );
}

/* Floating dock at the bottom of the screen, with the current section lit. */
export default function Nav() {
  const [active, setActive] = useState<string>('');

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!('IntersectionObserver' in window) || els.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Sections"
      className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 md:bottom-5"
    >
      <div className="flex items-center gap-1 rounded-full border-2 border-black bg-zinc-900/95 p-1.5 shadow-[4px_4px_0_0_#111] backdrop-blur sm:gap-2 sm:p-2">
        <a href="#top" aria-label="Back to top" className="hidden sm:block">
          <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-white/80 bg-white font-display text-[13px] font-black tracking-tighter text-black">
            SC
          </span>
        </a>
        <ul className="flex items-center">
          {navLinks.map((l) => {
            const on = active === l.href.slice(1);
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`block rounded-full px-2.5 py-1.5 text-[12px] font-bold transition-colors sm:px-3.5 sm:text-[13px] ${
                    on ? 'bg-white/10 text-amber-400' : 'text-white/85 hover:text-amber-300'
                  }`}
                >
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>
        <a
          href="#contact"
          className="inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-2 text-[12px] font-extrabold text-black transition-colors hover:bg-amber-300 sm:px-4 sm:text-[13px]"
        >
          Contact
          <ChevronRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </nav>
  );
}
