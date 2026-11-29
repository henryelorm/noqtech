import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Quote } from 'lucide-react';
import { FLAGSHIP_PRODUCTS, SERVICES, TESTIMONIAL, WHAT_WE_BUILD } from '@/lib/constants';
import { asset, cn } from '@/lib/utils';
import { Reveal, Section } from '@/components/ui/Section';
import { Shot } from './Shot';

/* ------------------------------------------------------------------ */
/* What we build — one tall tile beside two stacked tiles               */
/* ------------------------------------------------------------------ */
export function WhatWeBuild() {
  return (
    <Section labelledBy="build-title">
      <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <h2 id="build-title" className="text-display">
          What we build.
        </h2>
        <Link href="/products" className="group inline-flex items-center gap-2 font-semibold text-brand">
          See our products <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </Reveal>

      <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-12 lg:grid-rows-2">
        {WHAT_WE_BUILD.map((tile, i) => (
          <Reveal key={tile.kind} delay={i * 90} className={cn(i === 0 ? 'lg:col-span-7 lg:row-span-2' : 'lg:col-span-5')}>
            <Link
              href={tile.href}
              className="group flex h-full flex-col overflow-hidden rounded-3xl bg-paper transition-colors hover:bg-[#efede6]"
            >
              <div className={cn('overflow-hidden px-6 pt-6 sm:px-8 sm:pt-8', i === 0 ? 'flex-1' : '')}>
                <Shot
                  image={tile.image}
                  className={cn(
                    'rounded-b-none transition-transform duration-500 group-hover:-translate-y-1',
                    i === 0 ? 'h-full min-h-[280px] lg:min-h-0' : 'aspect-[16/9]',
                  )}
                />
              </div>
              <div className="flex items-end justify-between gap-4 bg-white p-6 sm:p-8">
                <div>
                  <p className="text-label uppercase text-muted">{tile.kind}</p>
                  <h3 className={cn('mt-2', i === 0 ? 'text-title' : 'text-2xl font-bold tracking-tight')}>{tile.tagline}</h3>
                  <p className="mt-2 text-sm text-body">{tile.example}</p>
                </div>
                <ArrowUpRight className="h-6 w-6 shrink-0 text-ink transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10 flex flex-wrap items-center gap-3">
        <span className="mr-1 text-sm font-semibold text-ink">We also build:</span>
        {SERVICES.filter((s) => !['websites', 'management-systems'].includes(s.id)).map((s) => (
          <Link
            key={s.id}
            href={`/services/#${s.id}`}
            className="rounded-full border border-line-strong px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
          >
            {s.name}
          </Link>
        ))}
      </Reveal>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Testimonial — placeholder until a real client quote is supplied      */
/* ------------------------------------------------------------------ */
export function Testimonial() {
  // Never show a placeholder quote to visitors: the section appears once a real quote is added
  if (TESTIMONIAL.quote.trim().startsWith('[')) return null;
  const hasPhoto = !TESTIMONIAL.photo.trim().startsWith('[');
  return (
    <Section tone="paper" labelledBy="testimonial-title">
      <h2 id="testimonial-title" className="sr-only">
        What our clients say
      </h2>
      <Reveal as="figure" className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        {hasPhoto && (
          <div className="mx-auto aspect-square w-48 overflow-hidden rounded-full sm:w-64 lg:col-span-4 lg:w-full lg:max-w-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(TESTIMONIAL.photo)} alt={TESTIMONIAL.name} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          </div>
        )}
        <div className={hasPhoto ? 'lg:col-span-8' : 'lg:col-span-10'}>
          <Quote className="h-10 w-10 text-brand" aria-hidden="true" />
          <blockquote className="mt-6 font-display text-title font-semibold leading-tight text-ink sm:text-[2.6rem]">
            <p>{TESTIMONIAL.quote}</p>
          </blockquote>
          <figcaption className="mt-8 text-base">
            <span className="font-semibold text-ink">{TESTIMONIAL.name}</span>
            <span className="text-muted"> — {TESTIMONIAL.role}</span>
          </figcaption>
        </div>
      </Reveal>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Products showcase                                                    */
/* ------------------------------------------------------------------ */
export function ProductsShowcase() {
  return (
    <Section labelledBy="products-title" id="products">
      <Reveal className="max-w-2xl">
        <h2 id="products-title" className="text-display">
          Our products.
        </h2>
        <p className="mt-5 text-lead">Software we build and run ourselves.</p>
      </Reveal>

      <ul className="mt-14 grid gap-6 md:grid-cols-3">
        {FLAGSHIP_PRODUCTS.map((p, i) => (
          <Reveal as="li" key={p.id} delay={i * 90}>
            <article className="group flex h-full flex-col">
              <Link href={`/products/${p.id}/`} className="block overflow-hidden rounded-2xl bg-paper p-4 sm:p-5" tabIndex={-1} aria-hidden="true">
                <Shot image={p.images[p.images.length > 1 ? 1 : 0]} className="aspect-[16/10] transition-transform duration-500 group-hover:scale-[1.02]" />
              </Link>
              <p className="mt-6 text-label uppercase text-muted">{p.kind}</p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight">{p.name}</h3>
              <p className="mt-2 text-[17px] leading-relaxed">{p.oneLiner}</p>
              <Link
                href={`/products/${p.id}/`}
                className="mt-5 inline-flex w-fit items-center gap-2 font-semibold text-brand underline-offset-4 hover:underline"
              >
                Learn more<span className="sr-only"> about {p.name}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
