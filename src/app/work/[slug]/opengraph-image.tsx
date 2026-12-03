import { ogContentType, ogSize, renderOgImage } from '../../og-image';
import { work } from '@/data/work';

export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'Project by Sumit Chavda';

export function generateStaticParams() {
  return work.map((w) => ({ slug: w.slug }));
}

/** Per-project social card: the project name, what it is, and its status. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = work.find((w) => w.slug === slug);
  if (!p) return renderOgImage();
  return renderOgImage({
    title: p.name.split(':')[0].toUpperCase(),
    line1: p.kind,
    line2: `Built by Sumit Chavda · ${p.year}`,
    chips: [
      [p.status === 'live' ? 'Live' : 'In progress', '#DCFCE7', '#111'],
      ...p.stack.slice(0, 2).map((s, i) => [s, i ? '#DBEAFE' : '#FEF3C7', i ? '#F59E0B' : '#7C3AED'] as [string, string, string]),
    ],
  });
}
