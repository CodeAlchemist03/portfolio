import Section from './ui/Section';
import Reveal from './ui/Reveal';
import { company } from '@/data/site';
import { writing } from '@/data/writing';
import { ArrowUpRight, BookIcon } from './ui/Icons';

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });

const KIND: Record<string, string> = {
  Engineering: 'border-blue-200 bg-blue-50 text-blue-800',
  Essay: 'border-amber-300 bg-amber-50 text-amber-900',
  Profile: 'border-violet-200 bg-violet-50 text-violet-800',
};

export default function Writing() {
  return (
    <Section
      id="writing"
      title="Writing"
      intro={`I write about Shopify, merchandising and building software on the ${company.name} blog: essays, a profile, and the engineering behind SellRank.`}
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {writing.map((a, i) => (
          <Reveal key={a.url} delay={(i % 3) * 0.05} className="h-full">
            <a
              href={a.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card card-hover group flex h-full flex-col p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <span className={`rounded-md border px-2 py-0.5 text-[11px] font-extrabold ${KIND[a.kind] ?? ''}`}>
                  {a.kind}
                </span>
                <ArrowUpRight className="h-4 w-4 text-gray-400 transition-colors group-hover:text-black" />
              </div>
              <h3 className="mt-4 font-display text-[1.05rem] leading-snug font-black tracking-tight text-black group-hover:underline">
                {a.title}
              </h3>
              <p className="mt-3 text-[13px] leading-relaxed text-gray-600">{a.summary}</p>
              <p className="mt-auto pt-5 text-[12px] font-bold text-gray-500">
                <time dateTime={a.date}>{formatDate(a.date)}</time> · {a.readingTime}
              </p>
            </a>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="mt-12 flex justify-center">
          <a
            href={company.authorPage}
            target="_blank"
            rel="noopener author"
            className="btn bg-black px-5 py-3 text-[14px] text-white shadow-[4px_4px_0_0_#7c3aed]"
          >
            <BookIcon />
            All my articles on the {company.name} blog
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
