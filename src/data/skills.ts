/* Only what the repos or the work show (from the verified résumé). */
export const skillGroups = [
  { title: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'C++', 'Liquid'] },
  {
    title: 'Frontend',
    items: ['React', 'Next.js (App Router, SSR/ISR)', 'Remix', 'Redux', 'Zustand', 'Tailwind CSS', 'Shopify Polaris', 'Core Web Vitals'],
  },
  { title: 'Mobile', items: ['React Native', 'Expo (Expo Router)', 'Google Play releases'] },
  {
    title: 'Backend',
    items: ['Node.js', 'Fastify', 'Hono', 'REST & GraphQL APIs', 'Webhooks', 'JWT auth', 'Rate limiting', 'Scheduled jobs'],
  },
  { title: 'Databases & Data', items: ['PostgreSQL', 'Prisma', 'MongoDB', 'BigQuery'] },
  {
    title: 'AI & LLMs',
    items: ['Gemini API', 'Claude API', 'Prompt design', 'Model fallback & hedging', 'Prompt caching', 'LLM evaluation', 'GANs'],
  },
  {
    title: 'Commerce',
    items: ['Shopify Admin GraphQL & Storefront APIs', 'Web Pixels', 'App Bridge', 'Metaobjects', 'Shopify Billing', 'Headless commerce', 'Razorpay'],
  },
  { title: 'Cloud & DevOps', items: ['Vercel', 'Render', 'Docker', 'GCP (BigQuery, Cloud Functions)', 'AWS', 'Neon', 'Git / GitHub'] },
  { title: 'Analytics', items: ['GA4', 'Google Tag Manager', 'Google Ads conversions', 'WebEngage', 'Looker Studio'] },
] as const;
