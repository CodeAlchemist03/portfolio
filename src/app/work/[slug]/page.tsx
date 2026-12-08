import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Nav, { TopBar } from '@/components/Nav';
import Reveal from '@/components/ui/Reveal';
import Tag from '@/components/ui/Tag';
import { ArrowUpRight, CheckCircle, ChevronRight, MailIcon } from '@/components/ui/Icons';
import { company, site } from '@/data/site';
import { work } from '@/data/work';
import { LuciraDeep, LuciraTop } from '@/components/case/LuciraShowcase';

export const dynamicParams = false;

export function generateStaticParams() {
  return work.map((w) => ({ slug: w.slug }));
}

type Props = { params: Promise<{ slug: string }> };

const STATUS = { live: 'Live', building: 'In progress', review: 'In review' } as const;
const SHADOWS = ['sh-violet', 'sh-amber', 'sh-blue', 'sh-yellow', 'sh-emerald', 'sh-double'];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = work.find((w) => w.slug === slug);
  if (!p) return {};
  const title = p.pageTitle;
  return {
    title,
    description: p.metaDescription,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { type: 'article', url: `${site.url}/work/${p.slug}`, title: `${title} | ${site.name}`, description: p.metaDescription },
    twitter: { card: 'summary_large_image', title: `${title} | ${site.name}`, description: p.metaDescription },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = work.findIndex((w) => w.slug === slug);
  if (index < 0) notFound();
  const p = work[index];
  const others = [...work.slice(index + 1), ...work.slice(0, index)].slice(0, 3);
  const pageUrl = `${site.url}/work/${p.slug}`;

  const isProduct = p.slug === 'upfront' || p.slug === 'sellrank';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: site.name, item: site.url },
          { '@type': 'ListItem', position: 2, name: 'Projects', item: `${site.url}/#work` },
          { '@type': 'ListItem', position: 3, name: p.name, item: pageUrl },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#page`,
        url: pageUrl,
        name: p.name,
        description: p.metaDescription,
        isPartOf: { '@id': `${site.url}/#website` },
        author: { '@id': `${site.url}/#person` },
        // Products have their own nodes on the home page; others are described here.
        about: isProduct
          ? { '@id': `${site.url}/#${p.slug}` }
          : { '@type': 'CreativeWork', name: p.name, url: p.url, description: p.summary, creator: { '@id': `${site.url}/#person` } },
      },
    ],
  };

  return (
    <>
      <header className="relative pb-6">
        <TopBar />
      </header>

      <main className="mx-auto max-w-5xl px-5 pt-6 pb-10 md:px-8">
        <nav aria-label="Breadcrumb" className="text-[13px] font-semibold text-gray-600">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <a href="/" className="hover:text-black hover:underline">
                Home
              </a>
            </li>
            <li aria-hidden>
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li>
              <a href="/#work" className="hover:text-black hover:underline">
                Projects
              </a>
            </li>
            <li aria-hidden>
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li aria-current="page" className="text-black">
              {p.name}
            </li>
          </ol>
        </nav>

        <Reveal>
          <div className="mt-8">
            <span className="btn bg-amber-400 px-3.5 py-1.5 text-[13px] text-black">{p.kind}</span>
            <h1 className="display mt-6 text-[2.9rem] sm:text-6xl md:text-[5.2rem]">{p.name}</h1>
            <p className="mt-4 text-[15px] font-bold text-gray-700">
              <span className={p.status === 'live' ? 'text-emerald-700' : 'text-amber-700'}>{STATUS[p.status]}</span>
              {' · '}
              {p.year}
            </p>
            {p.role && <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-gray-800">{p.role}</p>}

            <div className="mt-7 flex flex-wrap gap-3">
              {p.url && (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn bg-black px-4 py-2.5 text-[14px] text-white shadow-[4px_4px_0_0_#7c3aed]"
                >
                  Visit {new URL(p.url).hostname.replace('www.', '')}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {p.more?.map((m) => (
                <a key={m.href} href={m.href} target="_blank" rel="noopener" className="btn bg-white px-4 py-2.5 text-[14px] text-black">
                  {m.label}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal>
          <section className={`card ${SHADOWS[index % SHADOWS.length]} mt-12 p-6 md:p-9`} aria-labelledby="overview">
            <h2 id="overview" className="font-display text-2xl font-black tracking-tight text-black">
              Overview
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-gray-800">{p.summary}</p>
          </section>
        </Reveal>

        {p.slug === 'lucira' && <LuciraTop />}

        <Reveal>
          <section className="card mt-9 p-6 md:p-9" aria-labelledby="built">
            <h2 id="built" className="font-display text-2xl font-black tracking-tight text-black">
              {p.sections ? 'Highlights' : 'What I built'}
            </h2>
            <ul className="mt-5 space-y-3.5">
              {p.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-gray-800">
                  <CheckCircle className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        {p.systems && (
          <section className="mt-16" aria-labelledby="systems">
            <h2 id="systems" className="display text-center text-4xl uppercase md:text-5xl">
              The platform
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-center text-[15px] text-gray-700">
              {p.systems.length} connected systems, each with its own job.
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {p.systems.map((sys, i) => (
                <Reveal key={sys.name} delay={(i % 3) * 0.05} className="h-full">
                  <div className={`card card-hover ${SHADOWS[i % SHADOWS.length]} flex h-full flex-col p-5`}>
                    <span className="tile h-10 w-10 bg-amber-50 font-display text-[15px] font-black text-amber-700" aria-hidden>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-4 font-display text-[1.1rem] leading-tight font-black tracking-tight text-black">{sys.name}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-gray-700">{sys.what}</p>
                    <p className="mt-auto pt-4 text-[12px] font-bold text-gray-600">{sys.stack}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {p.slug === 'lucira' && <LuciraDeep />}

        {p.sections && (
          <section className="mt-16" aria-labelledby="in-detail">
            <h2 id="in-detail" className="display text-center text-4xl uppercase md:text-5xl">
              In detail
            </h2>
            <div className="mt-10 space-y-8">
              {p.sections.map((sec, i) => (
                <Reveal key={sec.title}>
                  <section className={`card ${i % 2 ? '' : SHADOWS[(i + 2) % SHADOWS.length]} p-6 md:p-8`}>
                    <h3 className="font-display text-xl font-black tracking-tight text-black md:text-2xl">{sec.title}</h3>
                    {sec.intro && <p className="mt-2 text-[14px] text-gray-700">{sec.intro}</p>}
                    <ul className="mt-4 space-y-3">
                      {sec.items.map((it) => (
                        <li key={it} className="flex gap-3 text-[14.5px] leading-relaxed text-gray-800">
                          <CheckCircle className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        <Reveal>
          <section className="card sh-yellow mt-9 p-6 md:p-9" aria-labelledby="stack">
            <h2 id="stack" className="font-display text-2xl font-black tracking-tight text-black">
              Stack
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </ul>
          </section>
        </Reveal>

        <section className="mt-16" aria-labelledby="more-work">
          <h2 id="more-work" className="display text-center text-4xl uppercase md:text-5xl">
            More projects
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {others.map((o, i) => (
              <Reveal key={o.slug} delay={i * 0.05} className="h-full">
                <a href={`/work/${o.slug}`} className={`card card-hover ${SHADOWS[(index + i + 1) % SHADOWS.length]} group flex h-full flex-col p-5`}>
                  <span className="text-[12px] font-bold text-gray-600">{o.kind}</span>
                  <span className="mt-2 font-display text-lg leading-tight font-black tracking-tight text-black group-hover:underline">
                    {o.name}
                  </span>
                  <span className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-gray-700">{o.summary}</span>
                  <span className="mt-auto inline-flex items-center gap-1 pt-4 text-[13px] font-extrabold text-blue-700">
                    Read more
                    <ChevronRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <a href="/#work" className="btn bg-white px-4 py-2.5 text-[14px] text-black">
              All projects
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>
        </section>

        <section className="card sh-emerald mt-16 mb-24 flex flex-col items-start justify-between gap-5 p-6 md:flex-row md:items-center md:p-8">
          <div>
            <p className="font-display text-2xl font-black tracking-tight text-black">Building something similar?</p>
            <p className="mt-1 text-[14px] text-gray-700">
              Roles, projects and collaborations are welcome. {company.name} also takes on client work.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="/#contact" className="btn bg-black px-4 py-2.5 text-[14px] text-white">
              Get in touch
            </a>
            <a href={`mailto:${site.email}`} className="btn bg-white px-4 py-2.5 text-[14px] text-black">
              <MailIcon />
              Email
            </a>
          </div>
        </section>
      </main>

      <Nav />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
