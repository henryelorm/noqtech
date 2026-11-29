import { ArrowRight } from 'lucide-react';
import { BENEFITS, CLOSING, STATS, STEPS } from '@/lib/constants';
import type { Benefit } from '@/lib/types';
import { asset, cn } from '@/lib/utils';
import { ButtonLink } from '@/components/ui/Button';
import { Placeholder } from '@/components/ui/Placeholder';
import { Container, Reveal, Section } from '@/components/ui/Section';

/* ------------------------------------------------------------------ */
/* How it works — numbered rows, not cards                              */
/* ------------------------------------------------------------------ */
export function HowItWorks({ tone = 'white' }: { tone?: 'white' | 'paper' }) {
  return (
    <Section tone={tone} labelledBy="how-title">
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <h2 id="how-title" className="text-display">
            How it works.
          </h2>
        </Reveal>
        <ol className="lg:col-span-8">
          {STEPS.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 80} className="grid grid-cols-[auto_1fr] gap-6 border-t border-line py-8 sm:gap-10 sm:py-10">
              <span aria-hidden="true" className="w-10 font-display text-5xl font-bold leading-none text-brand sm:w-14 sm:text-6xl">
                {i + 1}
              </span>
              <div>
                <h3 className="text-title">{step.title}</h3>
                <p className="mt-3 max-w-lg text-lg leading-relaxed">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Why NoqTech — one wide block, then two side by side                  */
/* ------------------------------------------------------------------ */
function BenefitVisual({ b, className }: { b: Benefit; className?: string }) {
  return (
    <div className={cn('overflow-hidden rounded-2xl', className)}>
      {'src' in b.visual ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={asset(b.visual.src)} alt={b.visual.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
      ) : (
        <Placeholder label={b.visual.placeholder} />
      )}
    </div>
  );
}

export function WhyNoqtech({ tone = 'paper' }: { tone?: 'white' | 'paper' }) {
  const [first, ...rest] = BENEFITS;
  return (
    <Section tone={tone} labelledBy="why-title">
      <Reveal>
        <h2 id="why-title" className="text-display">
          Why NoqTech.
        </h2>
      </Reveal>

      <Reveal className="mt-14 grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
        <BenefitVisual b={first} className="aspect-[4/3] lg:col-span-7" />
        <div className="lg:col-span-5">
          <h3 className="text-title">{first.title}</h3>
          <p className="mt-4 max-w-md text-lead">{first.line}</p>
        </div>
      </Reveal>

      <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:mt-24 lg:gap-14">
        {rest.map((b, i) => (
          <Reveal key={b.title} delay={i * 100}>
            <BenefitVisual b={b} className="aspect-[4/3]" />
            <h3 className="mt-7 text-title">{b.title}</h3>
            <p className="mt-3 max-w-md text-lg leading-relaxed">{b.line}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Bold one-line call to action band                                    */
/* ------------------------------------------------------------------ */
export function CtaBand({ line, tone = 'brand' }: { line: string; tone?: 'brand' | 'ink' }) {
  return (
    <Section tone={tone} className="py-24 sm:py-32">
      <Reveal className="flex flex-col items-start gap-10 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="max-w-[14ch] text-display text-white">{line}</h2>
        <ButtonLink href="/contact" size="lg" variant="light" className="shrink-0">
          Start a project <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </ButtonLink>
      </Reveal>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Stats — placeholders until NoqTech supplies real numbers             */
/* ------------------------------------------------------------------ */
export function StatsBand() {
  return (
    <section aria-label="NoqTech in numbers" className="bg-ink py-20 text-white sm:py-24">
      <Container>
        <dl className="grid gap-12 sm:grid-cols-3 sm:gap-6">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="border-l border-white/15 pl-6">
              <dd className="font-display text-6xl font-bold tracking-tight text-white sm:text-7xl">{s.value}</dd>
              <dt className="mt-3 text-base text-white/65">{s.label}</dt>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Closing call to action — large wordmark                              */
/* ------------------------------------------------------------------ */
export function ClosingCta() {
  return (
    <section aria-labelledby="closing-title" className="overflow-hidden bg-surface pb-20 pt-24 sm:pb-28 sm:pt-32">
      <Container>
        <Reveal>
          <p aria-hidden="true" className="select-none font-display text-mega font-bold text-ink">
            NoqTech<span className="text-brand">.</span>
          </p>
          <div className="mt-10 flex flex-col gap-8 border-t border-line pt-10 sm:flex-row sm:items-center sm:justify-between">
            <h2 id="closing-title" className="max-w-xl font-sans text-lead font-medium text-ink">
              {CLOSING.line}
            </h2>
            <ButtonLink href="/contact" size="lg" className="shrink-0">
              Start a project <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
