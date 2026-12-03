'use client';

import { useState } from 'react';
import Reveal from './ui/Reveal';
import { Monogram } from './Nav';
import { company, site } from '@/data/site';
import { ArrowUpRight, GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon, PinIcon, YouTubeIcon } from './ui/Icons';

const TOPICS = [
  { id: 'role', title: 'Job opportunity', note: 'Full-time or contract role' },
  { id: 'project', title: 'Project', note: 'Build or fix something' },
  { id: 'collab', title: 'Collaboration', note: 'Partnership or open source' },
  { id: 'hello', title: 'General enquiry', note: 'A question, or just hello' },
] as const;

/* Contact section: details on the left, a message form on the right. The form
   has no backend: it opens the visitor's own email app with the message
   filled in. */
export default function Contact() {
  const [topic, setTopic] = useState<(typeof TOPICS)[number]['id']>('role');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const t = TOPICS.find((x) => x.id === topic)?.title ?? 'Hello';
    const subject = `${t}${name ? ` from ${name}` : ''}`;
    const body = `${message}\n\n${name ? `— ${name}` : ''}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const socials = [
    { href: site.socials.github, label: 'GitHub', Icon: GitHubIcon, cls: 'text-gray-900' },
    { href: site.socials.linkedin, label: 'LinkedIn', Icon: LinkedInIcon, cls: 'text-blue-700' },
    { href: site.socials.youtube, label: 'YouTube', Icon: YouTubeIcon, cls: 'text-red-600' },
    { href: `mailto:${site.email}`, label: 'Email', Icon: MailIcon, cls: 'text-violet-700' },
  ];

  return (
    <footer id="contact" className="relative pt-20 pb-32 md:pt-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-16 h-px w-full bg-black/10 md:mb-20" />
        <Reveal>
          <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
            <h2 className="display text-[2.6rem] uppercase sm:text-6xl md:text-[4.5rem]">Let&apos;s Talk</h2>
            <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-gray-600 md:text-base">
              Building something that needs to scale? Roles, projects and collaborations are all welcome.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="space-y-6">
            <div className="card sh-emerald p-6">
              <h3 className="font-display text-lg font-black tracking-tight text-black">Contact details</h3>
              <ul className="mt-4 space-y-3 text-[14px] font-semibold">
                <li>
                  <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-gray-800 hover:text-black">
                    <span className="tile h-9 w-9 bg-violet-50 text-violet-700"><MailIcon /></span>
                    <span className="break-all">{site.email}</span>
                  </a>
                </li>
                <li>
                  <a href={`tel:${site.phoneHref}`} className="flex items-center gap-3 text-gray-800 hover:text-black">
                    <span className="tile h-9 w-9 bg-emerald-50 text-emerald-700"><PhoneIcon /></span>
                    {site.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3 text-gray-800">
                  <span className="tile h-9 w-9 bg-blue-50 text-blue-700"><PinIcon /></span>
                  {site.location}
                </li>
              </ul>
              <a
                href={company.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1 text-[13px] font-extrabold text-blue-700 hover:underline"
              >
                {company.name}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="card flex flex-wrap justify-center gap-4 p-5">
              {socials.map(({ href, label, Icon, cls }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="me noopener noreferrer"
                  aria-label={label}
                  className={`pop grid h-12 w-12 place-items-center rounded-xl border-2 border-black/15 bg-white hover:border-black hover:shadow-[3px_3px_0_0_#111] ${cls}`}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <form onSubmit={send} className="card p-6 md:p-7">
              <label className="block text-[13px] font-extrabold text-gray-800" htmlFor="c-name">
                Your name
              </label>
              <input
                id="c-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Who's writing?"
                className="mt-2 w-full rounded-xl border-2 border-black bg-gray-50 px-4 py-3 text-[14px] outline-none focus:bg-white focus:shadow-[3px_3px_0_0_#f59e0b]"
              />

              <p className="mt-5 text-[13px] font-extrabold text-gray-800">What&apos;s it about?</p>
              <div className="mt-2 grid gap-3 sm:grid-cols-2">
                {TOPICS.map((t) => {
                  const on = topic === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTopic(t.id)}
                      aria-pressed={on}
                      className={`rounded-xl border-2 px-4 py-3 text-left transition-all ${
                        on
                          ? 'border-black bg-amber-50 shadow-[3px_3px_0_0_#f59e0b]'
                          : 'border-black/15 bg-gray-50 hover:border-black/40'
                      }`}
                    >
                      <span className="block text-[14px] font-extrabold text-black">{t.title}</span>
                      <span className="block text-[12px] text-gray-600">{t.note}</span>
                    </button>
                  );
                })}
              </div>

              <label className="mt-5 block text-[13px] font-extrabold text-gray-800" htmlFor="c-msg">
                Message
              </label>
              <textarea
                id="c-msg"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, project or idea…"
                className="mt-2 w-full resize-y rounded-xl border-2 border-black bg-gray-50 px-4 py-3 text-[14px] outline-none focus:bg-white focus:shadow-[3px_3px_0_0_#f59e0b]"
              />

              <button
                type="submit"
                className="mt-5 w-full rounded-xl border-2 border-black bg-black py-3.5 text-[15px] font-extrabold text-white shadow-[4px_4px_0_0_#7c3aed] transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
              >
                Send message
              </button>
              <p className="mt-3 text-center text-[11px] text-gray-500">Opens your email app with the message filled in.</p>
            </form>
          </Reveal>
        </div>

        <div className="mt-20 flex flex-col items-center gap-3 text-center">
          <div className="flex items-center gap-2.5">
            <Monogram />
            <span className="font-display text-lg font-black tracking-tight text-black">
              SUMIT <span className="text-amber-500">CHAVDA</span>
            </span>
          </div>
          <p className="text-[13px] font-semibold text-gray-600">
            © {new Date().getFullYear()} Sumit Chavda • Software Engineer &amp; Founder, {company.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
