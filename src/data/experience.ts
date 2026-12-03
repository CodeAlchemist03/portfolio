export type Role = {
  company: string;
  role: string;
  dates: string;
  location?: string;
  current?: boolean;
  points: string[];
  stack: string[];
};

/* Matches the verified résumé (workspace resume/content.mjs, 30 Nov 2026). */
export const experience: Role[] = [
  {
    company: 'Lucira Jewelry',
    role: 'Software Engineer',
    dates: 'Sep 2025 — Present',
    location: 'Mumbai, India',
    current: true,
    points: [
      'Core engineer on the move from a Liquid Shopify theme to a headless storefront on Next.js (App Router), the Shopify Storefront API and a Fastify + MongoDB backend, serving ~500K monthly sessions; work spans architecture, releases, analytics instrumentation and production support across a 70-route storefront.',
      'Shipped Vault of Dreams, a 9+1-month jewellery savings plan, end to end: Razorpay recurring payments, ERP enrolment, instalment tracking and receipts. Rebuilt the ERP integration twice through breaking upstream schema changes.',
      'Built a metaobject-driven system for live gold, silver and platinum rate pages across 200+ Indian cities, with hourly ISR, per-metal sitemaps and a rate calculator on one shared rate-update path; legacy URLs were preserved to keep rankings.',
      'Cut Largest Contentful Paint by 55% (28.0s → 12.7s); shipped and measured conversion changes such as social proof, above-the-fold offers, paginated reviews and rage-click fixes.',
      'Designed and maintain 45+ GA4/GTM dataLayer events; modelled BigQuery tables behind a Python REST API that triggers WebEngage notifications, and set up Google Ads conversion tracking with order-level UTM attribution.',
      'Built MongoDB-backed admin dashboards that let marketing and operations update rates, offers and city content without engineering, and contributed to the in-store POS (Next.js).',
    ],
    stack: ['Next.js', 'Fastify', 'MongoDB', 'Shopify APIs', 'Razorpay', 'BigQuery', 'GA4', 'GTM', 'GCP'],
  },
  {
    company: 'LeelaRam Technologies',
    role: 'Founder & Software Engineer',
    dates: 'Jan 2026 — Present',
    location: 'Mumbai, India (remote)',
    current: true,
    points: [
      'Independent software company: I design, build, ship and run its products and client projects myself.',
      'Upfront, an AI resume and career app: built solo and taken from closed testing to production on Google Play in 3 weeks, with 68 screens in English and Hindi, a provider-agnostic AI layer, a Truth check against invented achievements, 22 REST endpoints and 452 passing server tests.',
      'SellRank, a multi-tenant Shopify app that ranks collections by 19 measures: passed Shopify App Store review and published in October 2026 with Shopify-billed plans, a database-leased scheduler and a reorder planner verified across 78,240 cases.',
      'Built the company platform on Next.js 15: 46 in-browser tools, 125+ articles, JWT auth with roles and Google sign-in, and a leads, support and hiring dashboard on Prisma + PostgreSQL with 4 scheduled jobs.',
      'Client work: led the redevelopment of PrimeStyle’s live Shopify store (US) and built the Chamunda Constructions site (114 indexable pages, React + Vite).',
    ],
    stack: ['React Native', 'Expo', 'Hono', 'Remix', 'Next.js', 'Shopify Admin API', 'Prisma', 'PostgreSQL', 'Gemini', 'Claude', 'Vercel'],
  },
  {
    company: 'Blazetrail Fintech Solutions',
    role: 'Software Development Engineer Intern',
    dates: 'Feb 2025 — Apr 2025',
    location: 'Mumbai, India',
    points: ['Designed, built and tested application features and APIs with the engineering team.'],
    stack: ['React.js', 'REST APIs', 'Postman', 'Git'],
  },
  {
    company: 'All World Gayatri Pariwar',
    role: 'Web Developer Intern',
    dates: 'May 2024 — Jul 2024',
    points: ['Built the interface for an audiobook app: browsing, search, adding, recording and playback.'],
    stack: ['React', 'JavaScript'],
  },
];

export const education = {
  school: 'K J Somaiya Institute of Technology, Mumbai',
  degree: 'B.Tech, Computer Engineering (AI & Machine Learning)',
  dates: '2021 — 2025',
  grade: 'CGPI 9.6 / 10',
  leadership: 'Joint Treasurer, IET student chapter',
};

export const certifications = [
  'AWS Academy Cloud Foundations',
  'EC-Council Ethical Hacking Essentials',
  'Google Analytics',
  'Power BI',
];
