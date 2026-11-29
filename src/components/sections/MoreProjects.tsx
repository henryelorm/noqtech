import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { OTHER_PRODUCTS } from '@/lib/constants';
import { Reveal, Section } from '@/components/ui/Section';
import { ProjectMedia } from './ProjectMedia';

/** Compact grid of NoqTech's apps and games (everything beyond the three flagship products). */
export function MoreProjects({
  tone = 'white',
  title = 'Apps and games.',
  line = 'More we have built — from mobile utilities to PC games.',
  headingLevel = 'h2',
}: {
  tone?: 'white' | 'paper';
  title?: string;
  line?: string;
  headingLevel?: 'h2' | 'h3';
}) {
  const Heading = headingLevel;
  return (
    <Section tone={tone} labelledBy="more-projects-title" className="pt-0 sm:pt-0 lg:pt-0">
      <Reveal className="max-w-2xl">
        <Heading id="more-projects-title" className="text-title">
          {title}
        </Heading>
        <p className="mt-3 text-lg">{line}</p>
      </Reveal>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {OTHER_PRODUCTS.map((p, i) => (
          <Reveal as="li" key={p.id} delay={i * 70}>
            <Link href={`/products/${p.id}/`} className="group flex h-full flex-col">
              <ProjectMedia product={p} className="aspect-[16/10] transition-transform duration-500 group-hover:-translate-y-1" />
              <span className="mt-5 text-label uppercase text-muted">{p.kind}</span>
              <span className="mt-1.5 flex items-center justify-between gap-3 font-display text-xl font-bold text-ink">
                {p.name}
                <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
              <span className="mt-1.5 text-[15px] leading-relaxed">{p.oneLiner}</span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
