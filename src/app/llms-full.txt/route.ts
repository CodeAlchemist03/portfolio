import { company, site } from '@/data/site';
import { work, research } from '@/data/work';
import { certifications, education, experience } from '@/data/experience';
import { skillGroups } from '@/data/skills';

// The whole portfolio as one plain-text file for AI answer engines.
export const dynamic = 'force-static';

export function GET() {
  const lines: string[] = [
    `# ${site.name}: ${site.role}`,
    '',
    site.intro,
    '',
    `Location: ${site.location}. Email: ${site.email}. Résumé: ${site.url}${site.resume}.`,
    `Founder of ${company.name} (${company.url}).`,
    '',
    '## Projects',
  ];
  for (const w of work) {
    lines.push('', `### ${w.name}`, `${w.kind} · ${w.year}${w.url ? ` · ${w.url}` : ''}`, '', w.summary, '');
    for (const h of w.highlights) lines.push(`- ${h}`);
    lines.push('', `Stack: ${w.stack.join(', ')}`);
    if (w.role) lines.push('', w.role);
    for (const sys of w.systems ?? []) lines.push(`- System: ${sys.name}: ${sys.what} (${sys.stack})`);
    for (const sec of w.sections ?? []) {
      lines.push('', `#### ${sec.title}`);
      if (sec.intro) lines.push(sec.intro);
      for (const it of sec.items) lines.push(`- ${it}`);
    }
  }
  lines.push('', '## Experience');
  for (const r of experience) {
    lines.push('', `### ${r.role}, ${r.company}`, `${r.dates}${r.location ? ` · ${r.location}` : ''}`, '');
    for (const p of r.points) lines.push(`- ${p}`);
    lines.push('', `Stack: ${r.stack.join(', ')}`);
  }
  lines.push('', '## Skills', '');
  for (const g of skillGroups) lines.push(`- ${g.title}: ${g.items.join(', ')}`);
  lines.push(
    '',
    '## Education',
    '',
    `${education.degree}, ${education.school}, ${education.dates}. ${education.grade}. ${education.leadership}.`,
    '',
    `Certifications: ${certifications.join(', ')}.`,
    '',
    '## Research',
    '',
    `${research.title}. ${research.venue}. ${research.status}. IEEE Xplore: ${research.ieeeUrl}`,
    research.summary,
    '',
  );
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex' },
  });
}
