import type { Metadata } from 'next';
import { breadcrumbSchema, pageMetadata, productListSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { ArrowRight } from 'lucide-react';
import { FLAGSHIP_PRODUCTS } from '@/lib/constants';
import { MoreProjects } from '@/components/sections/MoreProjects';
import { ButtonLink } from '@/components/ui/Button';
import { PageIntro } from '@/components/sections/PageIntro';
import { Feature } from '@/components/sections/Feature';
import { ClosingCta } from '@/components/sections/Blocks';

export const metadata: Metadata = pageMetadata({
  title: 'Products: church management system, music studio, apps and games',
  description:
    'NoqTech’s products: a church management system, Sonora Studio for music, NoqTech Opportunities, plus mobile apps and games built in Ghana.',
  path: '/products/',
});

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema([['Products', '/products/']]), productListSchema()]} />
      <PageIntro video="hero-rows" kicker="Products" title="Software we build and run ourselves." line="Platforms, apps and games — each made for real people in Ghana and beyond." />
      {FLAGSHIP_PRODUCTS.map((p, i) => (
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
              <ButtonLink href={`/products/${p.id}/`}>
                Full details<span className="sr-only"> about {p.name}</span> <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              {p.link && (
                <ButtonLink href={p.link.href} variant="secondary">
                  {p.link.label}
                </ButtonLink>
              )}
            </>
          }
        />
      ))}
      <MoreProjects tone="paper" />
      <ClosingCta />
    </>
  );
}
