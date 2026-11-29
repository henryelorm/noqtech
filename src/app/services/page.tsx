import type { Metadata } from 'next';
import { breadcrumbSchema, pageMetadata, servicesSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { MID_CTA, SERVICES, getProduct } from '@/lib/constants';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal, Section } from '@/components/ui/Section';
import { KeyIcon } from '@/components/icons/keys';
import { PageIntro } from '@/components/sections/PageIntro';
import { Feature } from '@/components/sections/Feature';
import { CtaBand, HowItWorks, WhyNoqtech } from '@/components/sections/Blocks';

export const metadata: Metadata = pageMetadata({
  title: 'Software development services in Ghana: web, mobile, AI and more',
  description:
    'Websites, web and mobile apps, management systems, AI and automation, games and cloud integrations — built in Ghana for organisations across Africa.',
  path: '/services/',
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema([['Services', '/services/']]), ...servicesSchema()]} />
      <PageIntro
        video="hero-network"
        kicker="Services"
        title="Modern software, built properly."
        line="Websites and web apps, management systems, mobile apps, AI, games and the cloud behind them — designed for how people in Ghana and across Africa actually work."
      >
        <ButtonLink href="/contact" size="lg" variant="light">
          Start a project <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </ButtonLink>
      </PageIntro>

      {/* The two core services, large */}
      {SERVICES.slice(0, 2).map((s, i) => {
        const example = s.example && getProduct(s.example.productId);
        return (
          <Feature
            key={s.id}
            id={s.id}
            kicker="Service"
            title={s.name}
            headline={s.headline}
            description={s.description}
            list={s.includes}
            images={example ? example.images.slice(0, 1) : []}
            reverse={i % 2 === 1}
            tone={i % 2 === 0 ? 'paper' : 'white'}
            footer={
              example && s.example && (
                <Link href={`/products/${example.id}/`} className="inline-flex items-center gap-2 font-semibold text-brand underline-offset-4 hover:underline">
                  {s.example.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )
            }
          />
        );
      })}

      {/* Everything else we build, as a grid */}
      <Section tone="paper" labelledBy="more-services-title">
        <Reveal className="max-w-2xl">
          <h2 id="more-services-title" className="text-display">
            And everything modern software needs.
          </h2>
        </Reveal>
        <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.slice(2).map((s, i) => (
            <Reveal as="li" key={s.id} delay={(i % 3) * 80} className={i === 0 ? 'md:col-span-2 lg:col-span-1 lg:row-span-2' : ''}>
              <article id={s.id} className={`flex h-full flex-col rounded-3xl p-7 sm:p-8 ${i === 0 ? 'bg-brand text-white/85 [&_h3]:text-white' : 'bg-white'}`}>
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${i === 0 ? 'bg-white/15 text-white' : 'bg-brand-subtle text-brand'}`}>
                  <KeyIcon name={s.icon} className="h-6 w-6" strokeWidth={1.75} />
                </span>
                <p className={`mt-6 text-label uppercase ${i === 0 ? 'text-white/70' : 'text-muted'}`}>{s.name}</p>
                <h3 className={`mt-2 font-display font-bold tracking-tight ${i === 0 ? 'text-3xl sm:text-4xl' : 'text-2xl'}`}>{s.headline}</h3>
                <p className="mt-3 text-[15px] leading-relaxed">{s.description}</p>
                <ul className="mt-6 space-y-2.5">
                  {s.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[15px]">
                      <Check className={`mt-0.5 h-4 w-4 shrink-0 ${i === 0 ? 'text-white' : 'text-brand'}`} aria-hidden="true" />
                      <span className={i === 0 ? 'text-white' : 'text-ink'}>{item}</span>
                    </li>
                  ))}
                </ul>
                {s.example && (
                  <Link
                    href={`/products/${s.example.productId}/`}
                    className={`mt-auto inline-flex items-center gap-2 pt-8 font-semibold underline-offset-4 hover:underline ${i === 0 ? 'text-white' : 'text-brand'}`}
                  >
                    {s.example.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </article>
            </Reveal>
          ))}
        </ul>
      </Section>

      <HowItWorks tone="paper" />
      <WhyNoqtech tone="white" />
      <CtaBand line={MID_CTA} />
    </>
  );
}
