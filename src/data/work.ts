export type Work = {
  slug: string;
  name: string;
  kind: string;
  url?: string;
  /** 'review' is a finished product waiting on a store's approval. */
  status: 'live' | 'building' | 'review';
  /** Marks projects rebuilt from the ground up, not iterated on. */
  rebuilt?: boolean;
  year: string;
  summary: string;
  highlights: string[];
  stack: string[];
  /** Title of the project's own page; " | Sumit Chavda" is added, so keep it under ~45. */
  pageTitle: string;
  /** Search snippet for the project's own page (keep it under ~155 characters). */
  metaDescription: string;
  /** Deeper pages about this project on leelaramtechnologies.com. */
  more?: { label: string; href: string }[];
};

/* Every figure here matches the verified résumé (workspace resume/AUDIT.md,
   30 Nov 2026). Change a number only when it changes there too. */
export const work: Work[] = [
  {
    slug: 'upfront',
    pageTitle: 'Upfront: AI Resume & Career App for Android',
    metaDescription:
      'Upfront, an AI resume and career app for Android built solo by Sumit Chavda: 68 screens, English and Hindi, live on Google Play since November 2026.',
    name: 'Upfront: AI Resume & Career',
    kind: 'Android app · LeelaRam Technologies',
    url: 'https://play.google.com/store/apps/details?id=com.smartysumit.upfront',
    status: 'live',
    year: '2026 — present',
    summary:
      'An AI resume and career app for Android, built solo and taken from closed testing to production on Google Play in three weeks (live 24 November 2026). It writes an honest, one-page, ATS-friendly resume from the user’s own words, then helps with the rest of the job search, in English and Hindi. Free to download.',
    highlights: [
      '68 screens covering guided resume building, one-page fitting, interview prep, cover letters, an application tracker and salary tools.',
      'A provider-agnostic AI layer: a model chain with fallback, hedged requests when a model is slow, a quota keeper that holds usage at 80% of free-tier limits, a visible request queue and Claude prompt caching.',
      'A Truth check that compares every resume line with the user’s own answers, plus a server guard that strips any number the model invents, so the AI cannot fabricate achievements.',
      'Privacy-first with no accounts; on-device fallbacks keep core features working when the server is unreachable.',
      'Abuse protection through per-install, per-network and global rate limits and Play Integrity; 22 REST endpoints, 452 passing server tests and an evaluation harness for prompt and model changes.',
    ],
    stack: ['React Native', 'Expo', 'TypeScript', 'Node.js (Hono)', 'Gemini API', 'Claude API', 'Zod', 'Zustand'],
    more: [
      { label: 'Upfront product page', href: 'https://www.leelaramtechnologies.com/upfront' },
      { label: 'Free career tools', href: 'https://www.leelaramtechnologies.com/upfront/tools' },
    ],
  },
  {
    slug: 'sellrank',
    pageTitle: 'SellRank: Shopify App for Collection Sorting',
    metaDescription:
      'SellRank, a Shopify app built by Sumit Chavda that ranks collections by 19 sales measures. Passed Shopify App Store review in October 2026.',
    name: 'SellRank',
    kind: 'Shopify app · LeelaRam Technologies',
    url: 'https://apps.shopify.com/sellrank-collection-sort',
    status: 'live',
    year: '2026 — present',
    summary:
      'A multi-tenant embedded Shopify app that ranks every collection by what actually sells and writes that order into Shopify’s own sorting, with no theme edits. It passed Shopify App Store review and was published in October 2026.',
    highlights: [
      'Ranks collections by 19 measures or a weighted 0–100 score using percentage-slot order plans.',
      'Live preview with pin, demote and hand-placement, plus drafts, scheduled publish, auto-revert and version history.',
      'Shopify-billed Free, Grow, Scale and Max plans; session-token auth, HMAC-verified webhooks, GDPR data redaction and per-shop signed pixel events.',
      'A database-leased scheduler for batched syncs and sort-drift checks, and a 90-day GA4 backfill.',
      'The reorder planner is verified exhaustively across 78,240 cases, plus an audit that runs against a live store.',
    ],
    stack: ['Remix', 'TypeScript', 'Shopify Admin GraphQL API', 'Web Pixels', 'Polaris', 'Prisma', 'PostgreSQL', 'Docker'],
    more: [
      { label: 'SellRank product page', href: 'https://www.leelaramtechnologies.com/products/sellrank' },
      { label: 'Setup guide', href: 'https://www.leelaramtechnologies.com/guides/sellrank' },
    ],
  },
  {
    slug: 'lucira',
    pageTitle: 'Lucira Jewelry: Headless Shopify Commerce',
    metaDescription:
      'How Sumit Chavda helped move Lucira Jewelry to a headless Next.js + Shopify storefront serving ~500K monthly sessions, with payments, SEO and analytics.',
    name: 'Lucira Jewelry',
    kind: 'Headless commerce platform',
    url: 'https://www.lucirajewelry.com/',
    status: 'live',
    rebuilt: true,
    year: '2025 — present',
    summary:
      'Core engineer on the move of a D2C lab-grown diamond jewellery brand from a Liquid Shopify theme to a headless storefront on Next.js (App Router), the Shopify Storefront API and a Fastify + MongoDB backend, serving ~500K monthly sessions across a 70-route storefront.',
    highlights: [
      'Shipped Vault of Dreams, a 9+1-month jewellery savings plan, end to end: Razorpay recurring payments, ERP enrolment, instalment tracking and receipts.',
      'Moved the savings-scheme product from a separate subdomain onto the main domain at full parity through a staged cutover, collapsing two codebases and hosting stacks into one.',
      'Built a metaobject-driven system for live gold, silver and platinum rate pages across 200+ Indian cities, with hourly ISR, per-metal sitemaps and a rate calculator on one shared rate-update path.',
      'Cut Largest Contentful Paint by 55% (28.0s → 12.7s) through image optimisation, code splitting and render-path fixes.',
      'A pincode-based nearest-store journey, a calibrated ring-size tool, and self-serve returns on Shopify’s Admin returns API.',
    ],
    stack: ['Next.js', 'Shopify Storefront API', 'Fastify', 'MongoDB', 'Razorpay', 'GA4 / GTM', 'BigQuery', 'GCP'],
  },
  {
    slug: 'primestyle',
    pageTitle: 'PrimeStyle: Shopify Store Redevelopment',
    metaDescription:
      'PrimeStyle: Sumit Chavda led the redevelopment of a live US jewellery Shopify store, from theme architecture to customisation flows and GA4 analytics.',
    name: 'PrimeStyle',
    kind: 'US jewellery storefront · LeelaRam client',
    url: 'https://primestyle.com/',
    status: 'live',
    rebuilt: true,
    year: '2026 — present',
    summary:
      'Led the end-to-end redevelopment of a live production Shopify store for a US diamond-jewellery brand selling online since 2001, working directly with the US-based owner and shipping in small, verified releases with no downtime.',
    highlights: [
      'Liquid theme architecture rebuilt rather than patched: templates, sections and the product data model.',
      'Product-customisation flows for metal, stone and shape.',
      'Recommendations and merchandising across the catalogue.',
      'GA4 analytics and third-party integrations.',
    ],
    stack: ['Shopify', 'Liquid', 'JavaScript', 'GA4 / GTM', 'Core Web Vitals'],
    more: [{ label: 'PrimeStyle case study', href: 'https://www.leelaramtechnologies.com/work/primestyle' }],
  },
  {
    slug: 'chamunda',
    pageTitle: 'Chamunda Constructions: Lead-Gen Website',
    metaDescription:
      'Chamunda Constructions: a React + Vite lead-generation site with 114 indexable pages, local SEO and Google Ads conversion tracking, built by Sumit Chavda.',
    name: 'Chamunda Constructions',
    kind: 'Lead-generation site · LeelaRam client',
    url: 'https://www.chamundaconstructions.in/',
    status: 'live',
    rebuilt: true,
    year: '2026',
    summary:
      'Designed, built and deployed a React + Vite site with static prerendering for a Mumbai building-finishing contractor that had no web presence, built for leads, local search and credibility with builders.',
    highlights: [
      '114 indexable pages generated from content data.',
      'Structured data for local SEO across Mumbai search terms.',
      'Google Ads conversion tracking on calls, WhatsApp and forms.',
      'Hosted on Vercel with a daily rebuild.',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'SEO', 'Vercel'],
    more: [{ label: 'Chamunda case study', href: 'https://www.leelaramtechnologies.com/work/chamunda-constructions' }],
  },
  {
    slug: 'leelaram',
    pageTitle: 'LeelaRam Technologies Platform on Next.js',
    metaDescription:
      'The LeelaRam Technologies platform built by Sumit Chavda on Next.js 15: 46 free tools, 125+ articles, auth, a dashboard and the product pages.',
    name: 'LeelaRam Technologies',
    kind: 'Company platform',
    url: 'https://www.leelaramtechnologies.com/',
    status: 'live',
    year: '2026 — present',
    summary:
      'The platform for the company I founded, built on Next.js 15 (App Router): product pages for SellRank and Upfront, case studies, 46 free in-browser tools and a long-form blog, all tied together by one structured-data graph.',
    highlights: [
      '46 free tools for small businesses and job seekers: GST invoice, quotation and salary-slip generators, UPI QR codes, PDF tools, salary and tax calculators, and a Shopify collection checker.',
      '125+ published articles on Shopify, careers and building software, each going live on its own date, with share images, an RSS feed and an llms.txt map for AI answer engines.',
      'JWT auth with roles and Google sign-in, and a leads, support and hiring dashboard on Prisma + PostgreSQL, with Upfront push campaigns and 4 scheduled Vercel jobs.',
    ],
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind CSS', 'JSON-LD', 'Vercel'],
    more: [
      { label: 'All client work', href: 'https://www.leelaramtechnologies.com/work' },
      { label: 'Free tools', href: 'https://www.leelaramtechnologies.com/tools' },
      { label: 'Blog', href: 'https://www.leelaramtechnologies.com/blog' },
    ],
  },
];

export const research = {
  title: 'Transforming Synthetic Aperture Radar Satellite Images to Optical Images Using Generative Adversarial Networks',
  venue: 'IEEE IGARSS 2025 — Brisbane, Australia',
  status: 'Presented & published on IEEE Xplore',
  /** Sumit's author page on IEEE Xplore, listing the published paper. */
  ieeeUrl: 'https://ieeexplore.ieee.org/author/320915377624799',
  summary:
    'Trained a GAN that turns radar (SAR) imagery into optical satellite imagery, improving the interpretability of weather-independent SAR data. Co-authored, presented and published at the IEEE Geoscience and Remote Sensing Symposium 2025.',
  stack: ['Python', 'PyTorch', 'TensorFlow', 'GANs', 'OpenCV'],
};
