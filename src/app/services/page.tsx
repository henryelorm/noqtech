import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { MID_CTA, SERVICES, getProduct } from '@/lib/constants';
import { ButtonLink } from '@/components/ui/Button';
import { PageIntro } from '@/components/sections/PageIntro';
import { Feature } from '@/components/sections/Feature';
import { CtaBand, HowItWorks, WhyNoqtech } from '@/components/sections/Blocks';

export const metadata: Metadata = {
  title: 'Services — Websites, web apps and management systems',
  description:
    'Web developers in Ghana building websites, web apps and management systems for churches, schools, small businesses and NGOs. Mobile-first, light on data, with ongoing support.',
  alternates: { canonical: './' },
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro kicker="Services" title="Two things, done properly." line="Websites and web apps, and management systems that take your organisation off paper and spreadsheets.">
        <ButtonLink href="/contact" size="lg">
          Start a project <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </ButtonLink>
      </PageIntro>

      {SERVICES.map((s, i) => {
        const example = getProduct(s.example.productId)!;
        return (
          <Feature
            key={s.id}
            id={s.id}
            kicker="Service"
            title={s.name}
            headline={s.headline}
            description={s.description}
            list={s.includes}
            images={example.images.slice(0, 1)}
            reverse={i % 2 === 1}
            tone={i % 2 === 0 ? 'paper' : 'white'}
            footer={
              <Link href={`/products#${example.id}`} className="inline-flex items-center gap-2 font-semibold text-brand underline-offset-4 hover:underline">
                {s.example.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />
        );
      })}

      <HowItWorks tone="paper" />
      <WhyNoqtech tone="white" />
      <CtaBand line={MID_CTA} />
    </>
  );
}
