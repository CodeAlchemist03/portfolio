export const site = {
  name: 'Sumit Chavda',
  role: 'Software Engineer & Founder',
  headline: 'Full-stack engineer who ships to production',
  tagline: 'TypeScript, React, Next.js, Node.js and AI products',
  url: 'https://sumitchavda.vercel.app',
  /* Kept under ~160 chars so search results don't truncate it. */
  metaDescription:
    'Sumit Chavda, full-stack software engineer in Mumbai and founder of LeelaRam Technologies. Builder of Upfront (Google Play) and SellRank (Shopify App Store).',
  location: 'Mumbai, India',
  email: 'sumitchavda3003@gmail.com',
  phone: '+91 98922 60330',
  phoneHref: '+919892260330',
  resume: '/resume.pdf',
  socials: {
    github: 'https://github.com/smartysumit',
    linkedin: 'https://linkedin.com/in/sumitchavda03',
    youtube: 'https://youtube.com/@sumitchavda-w3h',
  },
  intro:
    'I build production software end to end. At Lucira Jewelry I work on a headless Next.js + Shopify commerce platform serving ~500K monthly sessions, from payments and ERP integrations to analytics pipelines and performance. On my own I designed, built and shipped two live products: Upfront, an AI resume app on Google Play, and SellRank, a multi-tenant app on the Shopify App Store. B.Tech in Computer Engineering (AI & ML), CGPI 9.6; IEEE IGARSS 2025 author.',
} as const;

/* The company I founded, and its first product. The structured data points at
   the company site's own Organization node (@id), so search engines can tie
   this page and leelaramtechnologies.com to the same entity. */
export const company = {
  name: 'LeelaRam Technologies',
  role: 'Founder',
  url: 'https://www.leelaramtechnologies.com',
  schemaId: 'https://www.leelaramtechnologies.com/#organization',
  linkedin: 'https://www.linkedin.com/company/leelaram-technologies/',
  blog: 'https://www.leelaramtechnologies.com/blog',
  /** Sumit's author page on the company blog: every article he wrote. */
  authorPage: 'https://www.leelaramtechnologies.com/authors/sumit-chavda',
  slogan: 'Software that grows with your business',
  product: {
    name: 'SellRank',
    url: 'https://www.leelaramtechnologies.com/products/sellrank',
    appStoreUrl: 'https://apps.shopify.com/sellrank-collection-sort',
    status: 'Live on the Shopify App Store',
  },
  app: {
    name: 'Upfront',
    url: 'https://www.leelaramtechnologies.com/upfront',
    playUrl: 'https://play.google.com/store/apps/details?id=com.smartysumit.upfront',
    status: 'Live on Google Play (India), free to download',
  },
} as const;

export const metrics = [
  { value: '500K', label: 'Monthly sessions served', note: 'Lucira Jewelry, across India' },
  { value: '2', label: 'Products shipped solo', note: 'Upfront on Google Play, SellRank on Shopify' },
  { value: '452', label: 'Server tests passing', note: 'Upfront API, plus 78,240 SellRank cases' },
  { value: '55%', label: 'LCP reduction', note: '28.0s → 12.7s on the storefront' },
] as const;

/* Floating dock links (short labels so the pill fits on phones). */
export const navLinks = [
  { href: '/#about', label: 'About' },
  { href: '/#work', label: 'Work' },
  { href: '/#experience', label: 'Exp' },
  { href: '/#stack', label: 'Skills' },
  { href: '/#writing', label: 'Writing' },
] as const;

/* Words that run along the curved ribbon in the hero. */
export const ribbon = [
  'Shopify Apps',
  'Next.js',
  'Headless Commerce',
  'React Native',
  'TypeScript',
  'MongoDB',
  'PostgreSQL',
  'GA4 / GTM',
  'BigQuery',
  'Remix',
  'Founder, LeelaRam Technologies',
  'SellRank',
  'Upfront on Google Play',
] as const;
