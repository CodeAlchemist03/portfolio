import Section from './ui/Section';
import Reveal from './ui/Reveal';
import Tag from './ui/Tag';
import { experience } from '@/data/experience';
import { BriefcaseIcon, CheckCircle } from './ui/Icons';
import RoleDeck from './fx/RoleDeck';

export default function Experience() {
  return (
    <Section
      id="experience"
      title="Experience"
      intro="Swipe through the cards, or read the details below. Owning production systems end to end: architecture and delivery through instrumentation, release and support."
    >
      <Reveal>
        <RoleDeck />
      </Reveal>
      <div className="mx-auto max-w-4xl space-y-7">
        {experience.map((role, i) => (
          <Reveal key={role.company} delay={i * 0.05}>
            <article className={`card card-hover p-6 md:p-7 ${role.current ? 'sh-amber' : ''}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="flex items-center gap-2 font-display text-xl font-black tracking-tight text-black">
                    <BriefcaseIcon className="h-4 w-4 text-amber-600" />
                    {role.role}
                  </h3>
                  <p className="mt-1 text-[13px]">
                    <span className="font-extrabold text-gray-900">{role.company}</span>
                    {role.location && <span className="text-gray-500"> • {role.location}</span>}
                  </p>
                </div>
                <span
                  className={`rounded-lg border px-2.5 py-1 text-[12px] font-extrabold ${
                    role.current
                      ? 'border-amber-300 bg-amber-50 text-amber-900'
                      : 'border-black/15 bg-gray-100 text-gray-800'
                  }`}
                >
                  {role.dates}
                </span>
              </div>

              <div className="my-4 h-px bg-black/10" />

              <ul className="space-y-2.5">
                {role.points.map((pt) => (
                  <li key={pt} className="flex gap-2.5 text-[14px] leading-relaxed text-gray-700">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-5 flex flex-wrap gap-1.5">
                {role.stack.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
