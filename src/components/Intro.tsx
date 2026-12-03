import Image from 'next/image';
import portrait from '@/assets/profile.jpeg';
import Reveal from './ui/Reveal';
import { company, site } from '@/data/site';
import { MailIcon, PinIcon, TerminalIcon } from './ui/Icons';

/* "About" card right under the hero: portrait, intro and contact chips. */
export default function Intro() {
  return (
    <section id="about" className="relative py-10 md:py-14">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <Reveal>
          <article className="card sh-double p-6 md:p-9">
            <div className="grid gap-7 md:grid-cols-[13rem_1fr] md:gap-9">
              <div className="relative mx-auto w-44 md:w-full">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border-2 border-black shadow-[4px_4px_0_0_#111]">
                  <Image
                    src={portrait}
                    alt="Sumit Chavda"
                    fill
                    priority
                    sizes="(max-width: 768px) 176px, 208px"
                    className="object-cover"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-start gap-4">
                  <span className="tile h-12 w-12 shrink-0 bg-amber-400 text-black">
                    <TerminalIcon />
                  </span>
                  <h2 className="font-display text-2xl leading-tight font-black tracking-tight text-black md:text-[1.75rem]">
                    {site.name}: {site.role}
                  </h2>
                </div>

                <p className="mt-5 text-[15px] leading-relaxed text-gray-700">{site.intro}</p>

                <p className="mt-4 text-[15px] leading-relaxed text-gray-700">
                  At <strong className="text-black">{company.name}</strong> I build products and client
                  software. <strong className="text-black">{company.product.name}</strong> is{' '}
                  {company.product.status.toLowerCase()};{' '}
                  <strong className="text-black">{company.app.name}</strong>, an AI resume and career
                  app, is {company.app.status.toLowerCase()}. Alongside them I deliver Shopify
                  storefronts, Next.js platforms and ERP and payment integrations.
                </p>

                <ul className="mt-6 flex flex-wrap gap-2.5 text-[12px] font-bold">
                  <li className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1.5 text-blue-800">
                    <PinIcon className="h-3.5 w-3.5" />
                    {site.location}
                  </li>
                  <li>
                    <a
                      href={`mailto:${site.email}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-violet-200 bg-violet-50 px-2.5 py-1.5 text-violet-800 hover:bg-violet-100"
                    >
                      <MailIcon className="h-3.5 w-3.5" />
                      {site.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={company.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-amber-900 hover:bg-amber-100"
                    >
                      ◆ Founder, {company.name}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
