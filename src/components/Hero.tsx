import { TopBar } from './Nav';
import HeroName from './fx/HeroName';
import Ribbon from './fx/Ribbon';
import { company, metrics, site } from '@/data/site';
import { SparkIcon } from './ui/Icons';

const METRIC_COLOURS = ['text-amber-500', 'text-violet-600', 'text-blue-600', 'text-emerald-600'];

export default function Hero() {
  return (
    <header id="top" className="relative overflow-hidden pb-16 md:pb-24">
      <TopBar />

      <div className="glow pointer-events-none absolute top-24 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full" />
      <Ribbon />

      <div className="pointer-events-none relative z-10 mx-auto max-w-6xl px-5 pt-14 text-center md:px-8 md:pt-20">
        <div className="pointer-events-auto inline-block">
          <HeroName />
        </div>

        <div className="pointer-events-auto mt-6 flex justify-center">
          <span className="btn bg-amber-400 px-4 py-2 text-[13px] text-black sm:text-sm" data-cursor>
            <SparkIcon />
            Software Engineer | Founder, {company.name}
          </span>
        </div>

        <p className="pointer-events-auto mx-auto mt-5 max-w-2xl text-[15px] font-semibold text-gray-800 md:text-base">
          Headless commerce, Shopify apps &amp; analytics engineering · building{' '}
          <a
            href={company.product.appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border-b-[3px] border-amber-400 font-extrabold text-black transition-colors hover:bg-amber-100"
          >
            {company.product.name}
          </a>{' '}
          &amp;{' '}
          <a
            href={company.app.playUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border-b-[3px] border-violet-400 font-extrabold text-black transition-colors hover:bg-violet-100"
          >
            {company.app.name}
          </a>{' '}
          · {site.location}
        </p>

        <dl className="pointer-events-auto mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {metrics.map((m, i) => (
            <div key={m.label} className="card card-hover px-4 py-4 text-left" data-cursor>
              <dt className={`font-display text-3xl font-black tracking-tight md:text-[2.2rem] ${METRIC_COLOURS[i % 4]}`}>
                {m.value}
              </dt>
              <dd className="mt-1 text-[13px] leading-snug font-bold text-black">{m.label}</dd>
              <dd className="mt-0.5 text-[11px] leading-snug text-gray-500">{m.note}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}
