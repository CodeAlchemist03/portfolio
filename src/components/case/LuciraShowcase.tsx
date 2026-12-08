import Reveal from '../ui/Reveal';
import CountUp from './CountUp';
import ShotGallery, { type Shot } from './ShotGallery';

const D = '/work/lucira';

const DESKTOP: Shot[] = [
  { src: `${D}/storefront-home.webp`, w: 1440, h: 900, title: 'Home', caption: 'The headless homepage: banners, the scheme and store-finder shortcuts, and offers, all editable from the admin dashboard.' },
  { src: `${D}/storefront-collection.webp`, w: 1440, h: 900, title: 'Collection', caption: 'Faceted filters, sorting, store pickup and badges (trending, new arrival, faster delivery) on top of Shopify data.' },
  { src: `${D}/storefront-product.webp`, w: 1440, h: 900, title: 'Product page', caption: 'Metal and karat pickers, ring size, live savings, “stores nearby” and add to cart, with ERP-backed product details.' },
  { src: `${D}/gold-rate-page.webp`, w: 1440, h: 900, title: 'Gold rate page', caption: 'One of the rate pages for 214 cities: today’s 24K, 22K, 18K and 14K prices with state and city pickers.' },
  { src: `${D}/vault-of-dreams.webp`, w: 1440, h: 900, title: 'Vault of Dreams', caption: 'The 9+1 savings plan: pick a monthly amount and see the total benefit, then pay by Razorpay subscription.' },
  { src: `${D}/scratch-card-campaign.webp`, w: 1440, h: 900, title: 'Scratch & Win', caption: 'A campaign popup built in Scratch Card Studio in the admin: phone OTP, then an assured reward.' },
];

const MOBILE: Shot[] = [
  { src: `${D}/mobile-home.webp`, w: 390, h: 844, title: 'Home on a phone', caption: 'Category circles, a store finder and banners laid out for small screens.' },
  { src: `${D}/mobile-product.webp`, w: 390, h: 844, title: 'Product on a phone', caption: 'Images, video and a sticky bar with stores and add to cart.' },
  { src: `${D}/mobile-ring-sizer.webp`, w: 390, h: 844, title: 'Ring sizer', caption: 'Calibrate the screen with a card or coin, then measure a ring or a paper strip.' },
];

const STATS = [
  { n: 6, label: 'connected systems' },
  { n: 71, label: 'storefront pages' },
  { n: 250, label: 'API endpoints', prefix: '~' },
  { n: 214, label: 'cities with live rates' },
  { n: 44, label: 'tracked events' },
  { n: 500, label: 'monthly sessions', prefix: '~', suffix: 'K' },
];

/* Stats strip and the screenshot gallery: shown right after the overview. */
export function LuciraTop() {
  return (
    <>
      <Reveal>
        <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {STATS.map((s, i) => (
            <div key={s.label} className={`card card-hover px-4 py-4 ${['sh-amber', 'sh-violet', 'sh-blue', 'sh-yellow', 'sh-emerald', 'sh-double'][i]}`}>
              <dt className="font-display text-3xl font-black tracking-tight text-black">
                <CountUp to={s.n} prefix={s.prefix} suffix={s.suffix} />
              </dt>
              <dd className="mt-1 text-[12px] leading-snug font-bold text-gray-700">{s.label}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <section className="mt-16" aria-labelledby="screens">
        <h2 id="screens" className="display text-center text-4xl uppercase md:text-5xl">
          See it live
        </h2>
        <p className="mx-auto mt-4 mb-10 max-w-2xl text-center text-[15px] text-gray-700">
          Screens from the public storefront, captured in December 2026. Pick one to see what it does.
        </p>
        <ShotGallery desktop={DESKTOP} mobile={MOBILE} />
      </section>
    </>
  );
}

const LAYERS = [
  { label: 'Who uses it', items: ['🛍️ Shoppers', '📊 Marketing & ops', '🏬 Store teams'], tint: 'bg-amber-50' },
  { label: 'Apps', items: ['Storefront · Next.js', 'Admin dashboard', 'In-store POS', 'Workflow & inventory hub'], tint: 'bg-violet-50' },
  { label: 'Core', items: ['Commerce API · Fastify + MongoDB', 'Shopify store · catalogue, orders, returns'], tint: 'bg-blue-50' },
  {
    label: 'Connected services',
    items: ['Ornaverse ERP', 'Razorpay', 'PhonePe', 'WebEngage', 'Zoho CRM', 'FreJun', 'Olocker', 'GA4 + GTM', 'ClickPost', 'Nector', 'MSG91'],
    tint: 'bg-emerald-50',
  },
];

const FLOWS = [
  {
    title: 'A scheme instalment',
    tone: 'sh-violet',
    steps: [
      'Customer picks a monthly amount on Vault of Dreams',
      'Razorpay subscription takes the payment',
      'The server checks the signature and the amount',
      'ERP records the customer, enrolment and receipt',
      'Saved to MongoDB and sent to WebEngage for reminders',
    ],
  },
  {
    title: 'An order, attributed',
    tone: 'sh-amber',
    steps: [
      'A visitor arrives from an ad: UTM, gclid and fbclid are kept for 30 days',
      'Browsing fires GTM events: views, cart, wishlist, checkout steps',
      'Custom checkout takes PhonePe or Razorpay',
      'The order carries its campaign data',
      'GA4 funnel and journey reports show it in the admin',
    ],
  },
  {
    title: 'Today’s gold rate goes live',
    tone: 'sh-blue',
    steps: [
      'Ops enters 24K, 22K, silver and platinum rates in the admin',
      'The API stores the rate on one shared path',
      'Rate pages read it with city content from Shopify metaobjects',
      'Pages refresh hourly (ISR)',
      '214 city pages and the calculators show the new price',
    ],
  },
  {
    title: 'Insurance at the store',
    tone: 'sh-emerald',
    steps: [
      'A sale is billed in the POS',
      'Within 7 days, staff choose “insure”',
      'The invoice is re-read from the ERP, not trusted from the browser',
      'Olocker issues the policy',
      'The policy is saved, so the same piece can’t be insured twice',
    ],
  },
];

/* Platform map, step-by-step flows and illustrated tool sketches. */
export function LuciraDeep() {
  return (
    <>
      <section className="mt-16" aria-labelledby="map">
        <h2 id="map" className="display text-center text-4xl uppercase md:text-5xl">
          How it fits together
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-[15px] text-gray-700">
          Data flows down from the people using it, through the apps and the core, out to the services Lucira runs on.
        </p>
        <div className="card mx-auto mt-10 max-w-4xl p-5 md:p-8">
          {LAYERS.map((layer, i) => (
            <div key={layer.label}>
              {i > 0 && (
                <div className="flow-link" aria-hidden>
                  <span className="flow-dot" style={{ animationDelay: `${i * 0.35}s` }} />
                </div>
              )}
              <Reveal delay={i * 0.08}>
                <div className={`rounded-xl border-2 border-black ${layer.tint} p-4`}>
                  <p className="text-[11px] font-extrabold tracking-[0.14em] text-gray-600 uppercase">{layer.label}</p>
                  <ul className="mt-2.5 flex flex-wrap gap-2">
                    {layer.items.map((it) => (
                      <li key={it} className="rounded-lg border-2 border-black bg-white px-3 py-1.5 text-[13px] font-extrabold text-black shadow-[2px_2px_0_0_#111]">
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16" aria-labelledby="flows">
        <h2 id="flows" className="display text-center text-4xl uppercase md:text-5xl">
          How it works
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-[15px] text-gray-700">Four everyday journeys, step by step.</p>
        <div className="mt-10 grid gap-7 md:grid-cols-2">
          {FLOWS.map((f, fi) => (
            <Reveal key={f.title} delay={(fi % 2) * 0.06} className="h-full">
              <div className={`card ${f.tone} h-full p-6`}>
                <h3 className="font-display text-xl font-black tracking-tight text-black">{f.title}</h3>
                <ol className="flow-steps mt-5">
                  {f.steps.map((s, si) => (
                    <li key={s} className="flow-step" style={{ '--d': `${si * 0.12}s` } as React.CSSProperties}>
                      <span className="flow-num" aria-hidden>
                        {si + 1}
                      </span>
                      <span className="text-[14px] leading-relaxed text-gray-800">{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-16" aria-labelledby="sketches">
        <h2 id="sketches" className="display text-center text-4xl uppercase md:text-5xl">
          Inside the tools
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-[15px] text-gray-700">
          The internal tools hold real customer and sales data, so these are illustrations with sample values, drawn to show what each screen does.
        </p>
        <div className="mt-10 grid gap-7 lg:grid-cols-3">
          {/* Admin: metal rates */}
          <Reveal className="h-full">
            <figure className="card card-hover sh-amber flex h-full flex-col p-5">
              <SketchBar title="Admin · Update metal rates" />
              <div className="mt-4 grid grid-cols-2 gap-3">
                {[
                  ['24K gold', '₹13,063'],
                  ['22K gold', '₹12,018'],
                  ['Silver', '₹172'],
                  ['Platinum', '₹4,280'],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-lg border-2 border-black/15 bg-gray-50 px-3 py-2">
                    <p className="text-[11px] font-bold text-gray-600">{k} / g</p>
                    <p className="font-display text-lg font-black text-black">{v}</p>
                  </div>
                ))}
              </div>
              <span className="mt-4 self-start rounded-lg border-2 border-black bg-black px-3 py-1.5 text-[12px] font-extrabold text-white">
                Save · refresh rate pages
              </span>
              <figcaption className="mt-auto pt-4 text-[13px] leading-relaxed text-gray-700">
                Ops set the day’s rates once. Every city page and calculator updates, with no engineer involved.
              </figcaption>
            </figure>
          </Reveal>

          {/* POS: insurance */}
          <Reveal delay={0.06} className="h-full">
            <figure className="card card-hover sh-emerald flex h-full flex-col p-5">
              <SketchBar title="POS · Insure this purchase" />
              <div className="mt-4 rounded-lg border-2 border-black/15 bg-gray-50 p-3">
                <p className="text-[12px] font-bold text-gray-600">Invoice INV-0000 · sample</p>
                <p className="mt-1 text-[14px] font-extrabold text-black">Solitaire ring, 18K · ₹66,721</p>
                <p className="mt-1 inline-block rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-extrabold text-emerald-800">5 days left to insure</p>
              </div>
              <div className="mt-3 flex items-center gap-2 text-[12px] font-bold text-gray-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" /> Invoice checked against the ERP
              </div>
              <span className="mt-4 self-start rounded-lg border-2 border-black bg-emerald-500 px-3 py-1.5 text-[12px] font-extrabold text-black">
                Issue policy
              </span>
              <figcaption className="mt-auto pt-4 text-[13px] leading-relaxed text-gray-700">
                Store staff insure a piece in one step. The button locks after 7 days or once a policy exists.
              </figcaption>
            </figure>
          </Reveal>

          {/* POS: calling */}
          <Reveal delay={0.12} className="h-full">
            <figure className="card card-hover sh-violet flex h-full flex-col p-5">
              <SketchBar title="POS · Calls (FreJun + Zoho)" />
              <ul className="mt-4 space-y-2">
                {[
                  ['Customer A', 'Follow-up · 3 min', 'bg-amber-100 text-amber-800'],
                  ['Customer B', 'Store visit booked', 'bg-emerald-100 text-emerald-800'],
                  ['Customer C', 'Missed · call back', 'bg-red-100 text-red-800'],
                ].map(([n, t, c]) => (
                  <li key={n} className="flex items-center justify-between rounded-lg border-2 border-black/15 bg-gray-50 px-3 py-2">
                    <span className="text-[13px] font-extrabold text-black">{n}</span>
                    <span className={`rounded-md px-2 py-0.5 text-[11px] font-extrabold ${c}`}>{t}</span>
                  </li>
                ))}
              </ul>
              <figcaption className="mt-auto pt-4 text-[13px] leading-relaxed text-gray-700">
                The calling team sees logs, recordings and tags, and deals, meetings and birthdays sync with Zoho CRM.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function SketchBar({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-[13px] font-extrabold text-black">{title}</span>
      <span className="rounded-md border border-black/20 bg-white px-1.5 py-0.5 text-[10px] font-bold text-gray-600">Illustration</span>
    </div>
  );
}
