import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Placeholder } from '@/components/ui/Placeholder';
import { Container, Reveal } from '@/components/ui/Section';
import { PageIntro } from '@/components/sections/PageIntro';
import { ClosingCta, HowItWorks, WhyNoqtech } from '@/components/sections/Blocks';

export const metadata: Metadata = {
  title: 'About',
  description:
    'NoqTech Limited is a software company in Ghana building websites, apps and management systems for organisations that want to stop working on paper and spreadsheets.',
  alternates: { canonical: './' },
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        kicker="About"
        title="Software for how Africa works."
        line="NoqTech Limited is a software company in Ghana. We build websites, apps and management systems for churches, schools, small businesses and NGOs that are ready to move off paper and spreadsheets."
      >
        <ButtonLink href="/products" size="lg" variant="secondary">
          See our products
        </ButtonLink>
      </PageIntro>

      <section aria-label="The NoqTech team" className="bg-surface pb-20 sm:pb-28">
        <Container>
          <Reveal className="aspect-[16/8] overflow-hidden rounded-3xl">
            <Placeholder label="[Photo: the NoqTech team at work]" />
          </Reveal>
          <Reveal className="mt-12 grid gap-8 lg:grid-cols-12">
            <h2 className="text-title lg:col-span-5">We stay after launch.</h2>
            <div className="space-y-5 text-lg leading-relaxed lg:col-span-7">
              <p>
                We start with how your organisation works today, then build software that fits it — simple enough for anyone on your team, and
                light enough for the phones and connections people actually use.
              </p>
              <p>When it is live, we are still here. You can reach the team that built your system whenever you need help.</p>
              <ButtonLink href="/contact" className="mt-2">
                Talk to us <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      <WhyNoqtech tone="paper" />
      <HowItWorks />
      <ClosingCta />
    </>
  );
}
