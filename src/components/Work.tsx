import Section from './ui/Section';
import Reveal from './ui/Reveal';
import Tag from './ui/Tag';
import { work, type Work as WorkItem } from '@/data/work';
import { ArrowUpRight, CheckCircle, ChevronRight } from './ui/Icons';

const STATUS: Record<WorkItem['status'], { label: string; cls: string }> = {
  live: { label: 'Live', cls: 'text-emerald-700' },
  building: { label: 'In progress', cls: 'text-amber-700' },
  review: { label: 'In review', cls: 'text-violet-700' },
};

/* Shadow colour and icon-tile tint cycle per card. */
const ACCENTS = [
  { sh: 'sh-violet', tile: 'bg-violet-100 text-violet-700' },
  { sh: 'sh-amber', tile: 'bg-amber-100 text-amber-700' },
  { sh: 'sh-blue', tile: 'bg-blue-100 text-blue-700' },
  { sh: 'sh-yellow', tile: 'bg-yellow-100 text-yellow-700' },
  { sh: 'sh-emerald', tile: 'bg-emerald-100 text-emerald-700' },
  { sh: 'sh-double', tile: 'bg-orange-100 text-orange-700' },
];

export default function Work() {
  return (
    <Section
      id="work"
      title="Projects"
      intro="The products I build at LeelaRam Technologies (SellRank on the Shopify App Store and Upfront on Google Play) and the commerce and lead-generation platforms I designed, built and still maintain. “Rebuilt v2” means a second, ground-up rebuild: new architecture, not a reskin."
    >
      <div className="grid gap-7 md:grid-cols-2">
        {work.map((p, i) => {
          const a = ACCENTS[i % ACCENTS.length];
          const status = STATUS[p.status];
          return (
            <Reveal key={p.slug} delay={(i % 2) * 0.06} className="h-full">
              <article className={`card card-hover ${a.sh} flex h-full flex-col p-6 md:p-7`}>
                <div className="flex items-start gap-4">
                  <span className={`tile h-12 w-12 shrink-0 font-display text-xl font-black ${a.tile}`}>
                    {p.name.charAt(0)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="font-display text-xl leading-tight font-black tracking-tight text-black md:text-[1.4rem]">
                        <a href={`/work/${p.slug}`} className="hover:underline">
                          {p.name}
                        </a>
                      </h3>
                      {p.rebuilt && (
                        <span className="rounded-md border border-black/15 bg-gray-100 px-2 py-0.5 text-[11px] font-bold text-gray-700">
                          Rebuilt v2
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-[13px] font-semibold text-gray-500">{p.kind}</p>
                  </div>
                </div>

                <div className="my-5 h-px bg-black/10" />

                <p className="text-[14px] leading-relaxed text-gray-700">{p.summary}</p>

                <details className="group mt-4">
                  <summary className="cursor-pointer list-none text-[13px] font-extrabold text-blue-700 select-none hover:underline">
                    <span className="group-open:hidden">Show highlights ({p.highlights.length})</span>
                    <span className="hidden group-open:inline">Hide highlights</span>
                  </summary>
                  <ul className="mt-3 space-y-2.5">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex gap-2.5 text-[13px] leading-relaxed text-gray-700">
                        <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </details>

                <div className="mt-auto pt-5">
                  <div className="flex items-center justify-between gap-3 border-t border-black/10 pt-4 text-[13px]">
                    {p.url ? (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-extrabold text-blue-700 hover:underline"
                      >
                        {new URL(p.url).hostname.replace('www.', '')}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="font-semibold text-gray-500">{p.year}</span>
                    )}
                    <span className={`font-bold ${status.cls}`}>
                      {status.label}
                      {p.url && <span className="font-semibold text-gray-500"> · {p.year}</span>}
                    </span>
                  </div>
                  <a
                    href={`/work/${p.slug}`}
                    className="mt-3 inline-flex items-center gap-1 text-[13px] font-extrabold text-black hover:underline"
                  >
                    Full project page
                    <ChevronRight className="h-3.5 w-3.5" />
                  </a>
                  {p.more && (
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {p.more.map((m) => (
                        <li key={m.href}>
                          <a
                            href={m.href}
                            target="_blank"
                            rel="noopener"
                            className="inline-flex items-center gap-1 rounded-lg border-2 border-black bg-amber-50 px-2.5 py-1 text-[12px] font-extrabold text-black shadow-[2px_2px_0_0_#111] transition-transform hover:-translate-y-0.5"
                          >
                            {m.label}
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <Tag key={s}>{s}</Tag>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
