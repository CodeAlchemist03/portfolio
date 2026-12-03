import Section from './ui/Section';
import Reveal from './ui/Reveal';
import { certifications, education } from '@/data/experience';
import { ArrowUpRight, AwardIcon, BookIcon, CheckCircle } from './ui/Icons';

/* Education, certifications and the video résumé. */
export default function About() {
  return (
    <Section
      id="education"
      title="Education"
      intro="I finished a B.Tech in AI/ML while shipping production commerce platforms: the research and the engineering ran in parallel from the start."
    >
      <div className="grid gap-7 lg:grid-cols-2">
        <Reveal className="h-full">
          <div className="card card-hover sh-yellow flex h-full flex-col p-6 md:p-8">
            <h3 className="flex items-center gap-2 font-display text-lg font-black tracking-tight text-black uppercase">
              <BookIcon className="h-5 w-5 text-amber-600" />
              {education.school}
            </h3>
            <p className="mt-2 text-[14px] text-gray-700">{education.degree}</p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                <p className="font-display text-2xl font-black text-amber-600">{education.grade}</p>
                <p className="mt-1 text-[11px] font-bold text-gray-600 uppercase">Final standing</p>
              </div>
              <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
                <p className="font-display text-2xl font-black text-blue-700">{education.dates}</p>
                <p className="mt-1 text-[11px] font-bold text-gray-600 uppercase">Duration</p>
              </div>
            </div>

            <p className="mt-5 flex items-center gap-2 text-[13px] font-semibold text-gray-700">
              <CheckCircle className="h-4 w-4 text-emerald-600" />
              {education.leadership}
            </p>

            <div className="mt-auto pt-7">
              <p className="flex items-center gap-2 text-[13px] font-extrabold text-black">
                <AwardIcon className="h-4 w-4 text-violet-600" />
                Certifications
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {certifications.map((c) => (
                  <li
                    key={c}
                    className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-[12px] font-bold text-blue-800"
                  >
                    ✓ {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.06} className="h-full">
          <div className="card card-hover sh-blue flex h-full flex-col p-6 md:p-8">
            <h3 className="font-display text-lg font-black tracking-tight text-black uppercase">Video résumé</h3>
            <p className="mt-2 text-[14px] text-gray-700">
              Two minutes, in my own words: how I work and what I&apos;ve built.
            </p>

            <div className="mt-5 overflow-hidden rounded-xl border-2 border-black shadow-[3px_3px_0_0_#111]">
              <iframe
                src="https://www.youtube-nocookie.com/embed/rdqrq79y2Mo"
                title="Sumit Chavda, video résumé"
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="aspect-video w-full"
              />
            </div>

            <div className="mt-auto pt-6">
              <a
                href="https://youtu.be/rdqrq79y2Mo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[13px] font-extrabold text-blue-700 hover:underline"
              >
                Watch on YouTube
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
