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
  /** The systems that make up the project (shown as a grid on its page). */
  systems?: { name: string; what: string; stack: string }[];
  /** Detailed sections for the project page: each is a card with a list. */
  sections?: { title: string; intro?: string; items: string[] }[];
  /** Short line under the page title saying how the work was done. */
  role?: string;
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
    pageTitle: 'Lucira Jewelry: Headless Commerce Platform',
    metaDescription:
      'Lucira Jewelry’s commerce platform: headless Next.js + Shopify storefront, Fastify API, admin, in-store POS, ERP, CRM, payments and 44 tracked events.',
    name: 'Lucira Jewelry',
    kind: 'Headless commerce platform',
    url: 'https://www.lucirajewelry.com/',
    status: 'live',
    rebuilt: true,
    year: 'Sep 2025 — present',
    role:
      'Software Engineer. I develop across the whole platform with the Lucira engineering team: the Shopify Liquid store that ran production first, then the headless storefront, API, admin, POS, tracking and every integration.',
    summary:
      'Lucira Jewelry is a D2C lab-grown diamond jewellery brand with an online store and a network of retail stores across India. Its commerce runs on a platform of connected systems: a headless Next.js storefront on the Shopify Storefront API, a Fastify + MongoDB commerce API with about 250 endpoints, an admin dashboard, an in-store point of sale, a design-and-workflow panel and the Shopify store itself, wired to the Ornaverse ERP, Zoho CRM, FreJun, WebEngage, Razorpay and PhonePe. Together they serve ~500K monthly sessions.',
    highlights: [
      'Core engineer on the move from a Liquid Shopify theme to the headless Next.js storefront: 71 pages, a custom checkout, accounts, and legacy URLs preserved with 63 permanent redirects.',
      'Shipped Vault of Dreams, a 9+1-month jewellery savings plan, end to end: Razorpay recurring payments, ERP enrolment and receipts, instalment tracking and WebEngage sync.',
      'Built a metaobject-driven system for live gold, silver and platinum rate pages across 214 cities in 37 states and union territories, with hourly ISR, per-metal sitemaps and rate calculators.',
      'Cut Largest Contentful Paint by 55% (28.0s → 12.7s) through image optimisation, code splitting and render-path fixes.',
      'Designed 44 GTM/GA4 events across the funnel, with UTM, gclid and fbclid attribution carried through to orders, and GA4 funnel reports in the admin.',
      'Integrated the Ornaverse ERP (customers, schemes, receipts, invoices, credit notes), Olocker jewellery insurance in the POS, and FreJun calling and Zoho CRM for the store teams.',
    ],
    stack: ['Next.js 16', 'React 19', 'Shopify Storefront & Admin APIs', 'Fastify 5', 'MongoDB', 'PostgreSQL', 'Redux Toolkit', 'Razorpay', 'PhonePe', 'GA4 / GTM', 'GCP', 'Tailwind CSS'],
    systems: [
      {
        name: 'Storefront · lucirajewelry.com',
        what: 'The headless shop customers use: 71 pages for collections, products, a custom checkout, accounts, schemes, rate pages, store locator and the ring sizer.',
        stack: 'Next.js 16, React 19, Redux Toolkit, Shopify Storefront API',
      },
      {
        name: 'Shopify store · luciraonline.myshopify.com',
        what: 'The production storefront before the headless launch: a custom Liquid theme built on Dawn. It is still the catalogue, inventory, discounts, orders and returns backbone behind the headless site.',
        stack: 'Shopify, Liquid (Dawn 15.4.0 base), metafields and metaobjects, GoKwik, Admin API',
      },
      {
        name: 'Commerce API',
        what: 'About 250 endpoints for cart, checkout, payments, schemes, customers, returns, recommendations, smart collection sorting, analytics and webhooks.',
        stack: 'Fastify 5, MongoDB, scheduled jobs, webhooks',
      },
      {
        name: 'Admin dashboard',
        what: '35 screens that let marketing and operations run the site without engineering: metal rates, offers, banners, store pages, analytics and campaign tools.',
        stack: 'Next.js 16, the Commerce API',
      },
      {
        name: 'In-store POS',
        what: 'The point of sale used in Lucira’s stores: 38 screens and 68 API routes covering sales, estimates, schemes, repairs, transfers, walk-ins, calling and jewellery insurance.',
        stack: 'Next.js 16, MongoDB, PostgreSQL, Ornaverse, Zoho, FreJun, Olocker',
      },
      {
        name: 'Workflow & inventory hub',
        what: 'Internal tools for custom-design (CAD) tickets, workflow orders shared with the POS, store inventory and a 360° customer view.',
        stack: 'Next.js, Prisma + PostgreSQL, Shopify API',
      },
    ],
    sections: [
      {
        title: 'Storefront and checkout',
        items: [
          'Product pages read ERP-backed metafields (metal weights, diamonds, gemstones, lead time) with a size guide, social proof and “wear this with” suggestions.',
          'Collection pages with faceted filters, sorting, an in-store pickup toggle and stock ordered by the shopper’s pincode.',
          'A cart kept in sync both ways between Shopify and the API, merging a guest cart into the account at login, with coupons, loyalty coins, insurance, gold-coin offers and free gifts.',
          'A custom headless checkout (cart, shipping, payment, success and failure) with PhonePe and Razorpay.',
          'OTP login and an account area for orders, returns, store credits, schemes, rewards, referrals, wishlist and addresses.',
          'Store locator: pincode lookup and Haversine distance rank the nearest stores within 60 km; appointments and store visits use a 30 km radius.',
          'A ring sizer that calibrates the screen against a card or coin, then measures a ring or paper strip, with 15 tracked steps.',
          'Self-serve returns through Shopify’s returns API, with a 15-day window and insurance lines kept non-returnable.',
          'Lead capture: appointment booking, franchise enquiries, exhibition claims, an OTP spin wheel, scratch cards and the newsletter.',
        ],
      },
      {
        title: 'The Shopify store before headless',
        intro: 'Before the headless storefront, luciraonline.myshopify.com was the live production site. I developed it as a custom Liquid theme on Shopify’s Dawn 15.4.0, and it still runs the store behind the scenes.',
        items: [
          'About 25 custom theme sections: shop by shape, shop the look, styled by Lucira, store experience, gifting, collection grids, bestsellers, card grids, a founder story, why Lucira, trust icons, “featured in”, FAQs and blogs.',
          'Sticky add-to-cart, popular searches, an announcement bar and popup, and a custom login section.',
          'Gold, silver and platinum rate pages rendered by the theme, which the headless site later rebuilt on metaobjects.',
          'GoKwik checkout, Google Tag Manager, WebEngage, Zoho SalesIQ and Nector reviews and loyalty, wired into the theme.',
          'Kept live and stable during the cutover, and kept as the catalogue, checkout and order system the headless site runs on.',
        ],
      },
      {
        title: 'Savings scheme: Vault of Dreams',
        intro: 'A 9+1-month plan: the customer pays nine monthly instalments and the brand adds the tenth.',
        items: [
          'Razorpay subscriptions with server-side signature and amount checks.',
          'Each payment creates or finds the customer in the Ornaverse ERP, then records the scheme enrolment and a scheme receipt there.',
          'Enrolments and payments are stored in MongoDB and synced to WebEngage for reminders.',
          'The scheme moved from a separate subdomain onto the main domain at full parity, collapsing two codebases and hosting stacks into one.',
        ],
      },
      {
        title: 'Live metal rate pages',
        items: [
          'Gold, silver and platinum rate pages for 214 cities across 37 states and union territories, from one dynamic route.',
          'Rates and city content live in Shopify metaobjects and are updated from the admin on one shared rate path.',
          'Hourly ISR, a sitemap per metal, and gold and metal calculators on every page.',
        ],
      },
      {
        title: 'Integrations',
        items: [
          'Ornaverse ERP: product data, customers, scheme enrolments and receipts, invoice PDFs, and credit notes for exchange, buyback and advances.',
          'Zoho CRM: deals, meetings and birthdays in the POS, with checkout data forwarded to the CRM; Zoho SalesIQ chat on the site.',
          'FreJun: calls, call logs, recordings, analytics and agent tags for the store calling team, inside the POS.',
          'WebEngage: server-side events, birthday and anniversary reminders from 30 days out, and order-status updates.',
          'Payments: PhonePe and Razorpay for orders, Razorpay subscriptions for the scheme.',
          'Olocker: jewellery insurance issued from the POS within 7 days of purchase, checked against the ERP invoice and protected against double cover.',
          'Also ClickPost shipment tracking, Nector reviews and loyalty, MSG91 OTP, Convert experiments and the GA4 Data API.',
        ],
      },
      {
        title: 'Tracking and analytics',
        items: [
          '44 GTM/GA4 dataLayer events: page views, promotions, product impressions and views, cart, wishlist, checkout steps, purchase and payment failure, login and signup, leads, pincode, appointments, spin wheel and scratch cards, and occasion events.',
          'UTM parameters, gclid and fbclid are kept for 30 days and sent with every order, so revenue can be tied to campaigns.',
          'GA4 Data API reports in the admin: checkout funnel, journey analytics by channel group, and user activity.',
          'BigQuery tables behind a Python REST API that triggers WebEngage notifications; a daily GA4 sync for the app.',
        ],
      },
      {
        title: 'Admin dashboard',
        items: [
          'Metal rates (24K and 22K gold, silver, platinum), product discounts, top-bar and bank offers, free-gift tiers, the gold-coin offer, scheme offers and jewellery on EMI.',
          'Homepage content: hero and story banners, collection banners, curated looks and styled videos; store pages built from Shopify locations, and pincodes.',
          'Analytics: journey analytics, the checkout funnel, user activity, carts, wishlists, payments and product insights.',
          'Tools: smart collection sorting, diamond-shape and gemstone filters, Scratch Card Studio, exhibition leads and on-demand page refresh.',
        ],
      },
      {
        title: 'In-store POS',
        items: [
          'Catalogue, cart, checkout, invoices, orders and estimates; scheme enrolment in store.',
          'Reservations, repairs, branch transfers, buyers and non-buyers, walk-ins, voice-of-customer, deals and reports.',
          'Custom-design tickets shared with the workflow panel, with history and notifications; branded quote PDFs.',
          'Jewellery insurance through Olocker, FreJun calling and Zoho CRM built into the store workflow.',
        ],
      },
      {
        title: 'SEO and performance',
        items: [
          'Schema for Organization, WebSite search, stores, products with offers and ratings, breadcrumbs, FAQs, collections and blog posts.',
          '9 sitemaps (products, collections, pages, blogs, articles and one per metal), 63 legacy redirects and lowercase URL redirects.',
          'AVIF and WebP images, compression, the React compiler, idle-time loading and cached store lookups; LCP down 55%.',
        ],
      },
    ],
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
