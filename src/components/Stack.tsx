import Section from './ui/Section';
import Reveal from './ui/Reveal';
import { skillGroups } from '@/data/skills';

const ACCENTS = [
  { sh: '', tile: 'bg-amber-50 text-amber-600', mark: '</>' },
  { sh: '', tile: 'bg-violet-50 text-violet-600', mark: '{ }' },
  { sh: '', tile: 'bg-blue-50 text-blue-600', mark: 'DB' },
  { sh: 'sh-yellow', tile: 'bg-yellow-50 text-yellow-700', mark: '🛍' },
  { sh: 'sh-blue', tile: 'bg-emerald-50 text-emerald-600', mark: '📈' },
  { sh: 'sh-violet', tile: 'bg-orange-50 text-orange-600', mark: '☁' },
];

export default function Stack() {
  return (
    <Section
      id="stack"
      title="Technical Skills"
      intro="Weighted toward what I actually run in production, not everything I've touched."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const a = ACCENTS[i % ACCENTS.length];
          return (
            <Reveal key={group.title} delay={(i % 3) * 0.05} className="h-full">
              <div className={`card card-hover ${a.sh} h-full p-6`}>
                <div className="flex items-center gap-3">
                  <span className={`tile h-10 w-10 shrink-0 font-mono text-[12px] font-bold ${a.tile}`} aria-hidden>
                    {a.mark}
                  </span>
                  <h3 className="font-display text-lg font-black tracking-tight text-black">{group.title}</h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border-2 border-black/80 bg-white px-2.5 py-1 text-[12.5px] font-bold text-gray-800"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
