import { TopBar } from './Nav';
import { company, metrics, ribbon, site } from '@/data/site';
import { SparkIcon } from './ui/Icons';

const METRIC_COLOURS = ['text-amber-500', 'text-violet-600', 'text-blue-600', 'text-emerald-600'];

/* The skills ribbon: one long line of text flowing along a wave behind the
   name. SMIL animation, so it needs no client JavaScript. */
function Ribbon() {
  const line = Array.from({ length: 3 }, () => ribbon.join('  /  ')).join('  /  ');
  return (
    <svg
      className="pointer-events-none absolute inset-x-0 top-[45%] z-0 hidden h-[260px] w-full -translate-y-1/2 select-none md:top-1/2 md:block"
      viewBox="0 0 1440 260"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <path id="ribbon-path" d="M-40 60 C 260 260, 520 230, 720 120 S 1180 -20, 1480 190" />
      </defs>
      <text className="fill-gray-500 font-mono text-[13px] font-semibold tracking-[0.08em] uppercase">
        <textPath href="#ribbon-path" startOffset="0">
          {line}
          <animate attributeName="startOffset" from="0%" to="-100%" dur="60s" repeatCount="indefinite" />
        </textPath>
      </text>
    </svg>
  );
}

export default function Hero() {
  return (
    <header id="top" className="relative overflow-hidden pb-16 md:pb-24">
      <TopBar />

      <div className="glow pointer-events-none absolute top-24 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full" />
      <Ribbon />

      <div className="relative z-10 mx-auto max-w-6xl px-5 pt-14 text-center md:px-8 md:pt-20">
        <h1 className="display text-[5.2rem] sm:text-[8rem] md:text-[10.5rem]">SUMIT</h1>
        <p
          className="mt-1 font-deva text-[4.2rem] leading-[1.15] font-extrabold text-gray-400 sm:text-[6rem] md:text-[7.5rem]"
          lang="hi"
          aria-label="Chavda"
        >
          चावडा
        </p>

        <div className="mt-6 flex justify-center">
          <span className="btn bg-amber-400 px-4 py-2 text-[13px] text-black sm:text-sm">
            <SparkIcon />
            Software Engineer | Founder, {company.name}
          </span>
        </div>

        <p className="mx-auto mt-5 max-w-2xl text-[15px] font-semibold text-gray-800 md:text-base">
          Headless commerce, Shopify apps &amp; analytics engineering · building{' '}
          <a
            href={company.product.appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border-b-[3px] border-amber-400 font-extrabold text-black hover:bg-amber-100"
          >
            {company.product.name}
          </a>{' '}
          &amp;{' '}
          <a
            href={company.app.playUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border-b-[3px] border-violet-400 font-extrabold text-black hover:bg-violet-100"
          >
            {company.app.name}
          </a>{' '}
          · {site.location}
        </p>

        <dl className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {metrics.map((m, i) => (
            <div key={m.label} className="card card-hover px-4 py-4 text-left">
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
