import type { ReactNode } from 'react';
import { Container, Reveal } from '@/components/ui/Section';

/** Inner-page opening: one big headline and a single line. */
export function PageIntro({ kicker, title, line, children }: { kicker: string; title: string; line: string; children?: ReactNode }) {
  return (
    <section className="bg-surface pb-16 pt-32 sm:pb-24 sm:pt-44">
      <Container>
        <Reveal>
          <p className="text-label uppercase text-brand">{kicker}</p>
          <h1 className="mt-5 max-w-[16ch] text-hero">{title}</h1>
          <p className="mt-7 max-w-2xl text-lead">{line}</p>
          {children && <div className="mt-10 flex flex-wrap gap-3">{children}</div>}
        </Reveal>
      </Container>
    </section>
  );
}
