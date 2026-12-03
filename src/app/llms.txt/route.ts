import { company, site } from '@/data/site';
import { work, research } from '@/data/work';
import { experience, education } from '@/data/experience';
import { writing } from '@/data/writing';

// llms.txt (llmstxt.org): a plain-markdown map of this site for AI answer
// engines. Built from the same data files as the page, so it can't drift.
export const dynamic = 'force-static';

export function GET() {
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.name} is a full-stack software engineer in ${site.location} and the founder of ${company.name}. He works on a headless Next.js + Shopify commerce platform at Lucira Jewelry, and designed, built and shipped two live products on his own: Upfront, an AI resume and career app on Google Play, and SellRank, a Shopify app on the Shopify App Store.`,
    '',
    `Contact: ${site.email}. Résumé: ${site.url}${site.resume}. Company: ${company.url}.`,
    '',
    '## Products',
    `- [Upfront: AI Resume & Career](${company.app.playUrl}): an honest AI resume builder and career companion for Android, live on Google Play in India since 24 November 2026, free to download. Product page: ${company.app.url}`,
    `- [SellRank](${company.product.appStoreUrl}): a Shopify app that ranks collection pages by what actually sells; live on the Shopify App Store since October 2026. Product page: ${company.product.url}`,
    '',
    '## Work',
    ...work.map((w) => `- [${w.name}](${site.url}/work/${w.slug}) (${w.kind}, ${w.year}): ${w.summary}${w.url ? ` Live: ${w.url}.` : ''}${w.more ? ` More: ${w.more.map((m) => `[${m.label}](${m.href})`).join(', ')}.` : ''}`),
    '',
    '## Experience',
    ...experience.map((r) => `- ${r.role}, ${r.company} (${r.dates})`),
    '',
    '## Education and research',
    `- ${education.degree}, ${education.school} (${education.dates}), ${education.grade}.`,
    `- ${research.title}. ${research.venue}. ${research.status}: [IEEE Xplore author page](${research.ieeeUrl}).`,
    '',
    '## Writing',
    ...writing.map((a) => `- [${a.title}](${a.url}): ${a.summary}`),
    '',
    '## Profiles',
    `- [GitHub](${site.socials.github})`,
    `- [LinkedIn](${site.socials.linkedin})`,
    `- [YouTube](${site.socials.youtube})`,
    `- [${company.name}](${company.url})`,
    `- [Articles by Sumit Chavda](${company.authorPage})`,
    '',
    '## Optional',
    `- [Full text](${site.url}/llms-full.txt): every project and role in full, in one plain-text file.`,
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex' },
  });
}
