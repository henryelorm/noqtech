import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Check } from 'lucide-react';
import { PRODUCTS, getProduct } from '@/lib/constants';
import { breadcrumbSchema, pageMetadata, softwareSchema } from '@/lib/seo';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal, Section } from '@/components/ui/Section';
import { PageIntro } from '@/components/sections/PageIntro';
import { Shot } from '@/components/sections/Shot';
import { ProjectMedia } from '@/components/sections/ProjectMedia';
import { ClosingCta } from '@/components/sections/Blocks';
import { JsonLd } from '@/components/seo/JsonLd';

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const p = getProduct((await params).id);
  if (!p) return {};
  return pageMetadata({ title: p.seoTitle, description: p.seoDescription, path: `/products/${p.id}/` });
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const p = getProduct((await params).id);
  if (!p) notFound();
  // Related: same group first (apps with apps, games with games), then the rest
  const others = [...PRODUCTS.filter((o) => o.id !== p.id && o.group === p.group), ...PRODUCTS.filter((o) => o.group !== p.group)].slice(0, 4);
  const [, ...more] = p.images;

  return (
    <>
      <JsonLd data={[softwareSchema(p), breadcrumbSchema([['Products', '/products/'], [p.name, `/products/${p.id}/`]])]} />

      <PageIntro video="hero-rows" kicker={p.kind} title={p.name} line={p.description}>
        {p.link && (
          <ButtonLink href={p.link.href} size="lg" variant="light">
            {p.link.label}
          </ButtonLink>
        )}
        <ButtonLink href="/contact" size="lg" variant={p.link ? 'outline-light' : 'light'}>
          {p.status === 'in-development' ? 'Ask about it' : 'Talk to us'} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </ButtonLink>
      </PageIntro>

      <section aria-label={p.images.length ? `${p.name} screenshots` : `${p.name} cover`} className="bg-paper py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <ProjectMedia product={p} eager large className="aspect-[16/10]" />
          </Reveal>
          {more.length > 0 && (
            <div className={more.length > 1 ? 'mt-5 grid gap-5 sm:grid-cols-2' : 'mt-5'}>
              {more.map((img) => (
                <Reveal key={img.src}>
                  <Shot image={img} className="aspect-[16/10]" />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <Section labelledBy="features-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 id="features-title" className="text-display">
              {p.headline}
            </h2>
            {p.facts && (
              <dl className="mt-10 flex gap-10">
                {p.facts.map((f) => (
                  <div key={f.label}>
                    <dd className="font-display text-5xl font-bold text-ink">{f.value}</dd>
                    <dt className="mt-1 text-sm text-muted">{f.label}</dt>
                  </div>
                ))}
              </dl>
            )}
          </Reveal>
          <Reveal delay={100} className="lg:col-span-7">
            <h3 className="text-label uppercase text-brand">What it does</h3>
            <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-3 border-t border-line pt-5 text-lg text-ink">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section tone="paper" labelledBy="more-title">
        <h2 id="more-title" className="text-title">
          More from NoqTech
        </h2>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2">
          {others.map((o) => (
            <li key={o.id}>
              <Link href={`/products/${o.id}/`} className="group flex items-center justify-between gap-6 rounded-2xl bg-white p-6 transition-shadow hover:shadow-card sm:p-8">
                <span>
                  <span className="text-label uppercase text-muted">{o.kind}</span>
                  <span className="mt-1 block font-display text-2xl font-bold text-ink">{o.name}</span>
                  <span className="mt-1 block text-[15px]">{o.oneLiner}</span>
                </span>
                <ArrowRight className="h-6 w-6 shrink-0 text-brand transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <ClosingCta />
    </>
  );
}
