import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '@/lib/constants';
import { ButtonLink } from '@/components/ui/Button';
import { PageIntro } from '@/components/sections/PageIntro';
import { Feature } from '@/components/sections/Feature';
import { ClosingCta } from '@/components/sections/Blocks';

export const metadata: Metadata = {
  title: 'Products — Church Management System, Sonora Studio, NoqTech Opportunities',
  description:
    'NoqTech’s products: a church management system for churches in Ghana, Sonora Studio for making music in the browser, and NoqTech Opportunities for scholarships, jobs and events.',
  alternates: { canonical: './' },
};

export default function ProductsPage() {
  return (
    <>
      <PageIntro kicker="Products" title="Software we build and run ourselves." line="Three products, each made for real people in Ghana and across Africa." />
      {PRODUCTS.map((p, i) => (
        <Feature
          key={p.id}
          id={p.id}
          kicker={p.kind}
          title={p.name}
          headline={p.headline}
          description={p.description}
          list={p.features}
          images={p.images}
          reverse={i % 2 === 1}
          tone={i % 2 === 1 ? 'white' : 'paper'}
          aside={
            p.facts && (
              <dl className="mt-8 flex gap-10">
                {p.facts.map((f) => (
                  <div key={f.label}>
                    <dd className="font-display text-4xl font-bold text-ink">{f.value}</dd>
                    <dt className="mt-1 text-sm text-muted">{f.label}</dt>
                  </div>
                ))}
              </dl>
            )
          }
          footer={
            <>
              <ButtonLink href={p.link.href}>{p.link.label}</ButtonLink>
              {p.id === 'church-management-system' && (
                <ButtonLink href="/contact" variant="secondary">
                  Get it for your church <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              )}
            </>
          }
        />
      ))}
      <ClosingCta />
    </>
  );
}
