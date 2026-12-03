import Section from './ui/Section';
import Reveal from './ui/Reveal';
import Tag from './ui/Tag';
import { research } from '@/data/work';
import { ArrowUpRight, AwardIcon, CheckCircle } from './ui/Icons';

export default function Research() {
  return (
    <Section id="research" title="Research">
      <Reveal>
        <article className="card card-hover sh-double mx-auto max-w-4xl p-6 md:p-9">
          <div className="flex flex-wrap items-center gap-3">
            <span className="tile h-11 w-11 bg-violet-100 text-violet-700">
              <AwardIcon className="h-5 w-5" />
            </span>
            <span className="rounded-md border border-amber-300 bg-amber-50 px-2 py-0.5 text-[11px] font-extrabold text-amber-900">
              IEEE IGARSS 2025
            </span>
          </div>

          <h3 className="mt-5 font-display text-xl leading-snug font-black tracking-tight text-black md:text-2xl">
            {research.title}
          </h3>
          <p className="mt-2 text-[13px] font-extrabold text-amber-700">{research.venue}</p>
          <p className="mt-4 text-[15px] leading-relaxed text-gray-700">{research.summary}</p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-5">
            <ul className="flex flex-wrap gap-1.5">
              {research.stack.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-emerald-700">
                <CheckCircle />
                {research.status}
              </span>
              <a
                href={research.ieeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-blue-600 px-3.5 py-2 text-[13px] text-white"
              >
                View on IEEE Xplore
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </article>
      </Reveal>
    </Section>
  );
}
