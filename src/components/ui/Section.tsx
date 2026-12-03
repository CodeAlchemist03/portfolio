import type { ReactNode } from 'react';
import Reveal from './Reveal';

type Props = {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
};

/* Section with a huge centred display title, a short intro and a hairline
   divider above it. */
export default function Section({ id, title, intro, children }: Props) {
  return (
    <section id={id} className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-16 h-px w-full bg-black/10 md:mb-20" />
        <Reveal>
          <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
            <h2 className="display text-[2.6rem] uppercase sm:text-6xl md:text-[4.5rem]">{title}</h2>
            {intro && (
              <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-muted md:text-base">
                {intro}
              </p>
            )}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
