import type { Metadata } from 'next';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { ArrowRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { asset } from '@/lib/utils';
import { Container, Reveal } from '@/components/ui/Section';
import { PageIntro } from '@/components/sections/PageIntro';
import { ClientsBand } from '@/components/sections/ClientsBand';
import { ClosingCta, HowItWorks, WhyNoqtech } from '@/components/sections/Blocks';

export const metadata: Metadata = pageMetadata({
  title: 'About NoqTech, a software company in Ghana',
  description:
    'NoqTech Limited is a software company in Ghana building websites, apps and management systems for organisations moving off paper and spreadsheets.',
  path: '/about/',
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([['About', '/about/']])} />
      <PageIntro
        video="hero-network"
        kicker="About"
        title="Software for how Africa works."
        line="NoqTech Limited is a software company in Ghana. We build websites, apps and management systems for churches, schools, small businesses and NGOs that are ready to move off paper and spreadsheets."
      >
        <ButtonLink href="/products" size="lg" variant="light">
          See our products
        </ButtonLink>
      </PageIntro>
      <ClientsBand />

      <section aria-label="What we build" className="bg-surface py-20 sm:py-28">
        <Container>
          <Reveal className="aspect-[16/8] overflow-hidden rounded-3xl bg-ink">
            {/* Real product screens; swap for a team photo when one is available */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset('/videos/hero-bg-poster.webp')}
              alt="Screens from NoqTech products: the Church Management System, Sonora Studio and NoqTech Opportunities"
              width={1600}
              height={900}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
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
