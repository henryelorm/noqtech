import type { ReactNode } from 'react';
import { Check } from 'lucide-react';
import type { Image } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Reveal, Section } from '@/components/ui/Section';
import { Shot } from './Shot';

/**
 * Large alternating feature block (products, services, work): screenshots on one side,
 * a short headline, a few lines and a checklist on the other.
 */
export function Feature({
  id,
  kicker,
  title,
  headline,
  description,
  list,
  images,
  reverse = false,
  tone = 'white',
  footer,
  aside,
}: {
  id: string;
  kicker: string;
  title: string;
  headline: string;
  description: string;
  list: string[];
  images: Image[];
  reverse?: boolean;
  tone?: 'white' | 'paper';
  footer?: ReactNode;
  aside?: ReactNode;
}) {
  const [main, ...more] = images;
  return (
    <Section id={id} tone={tone} labelledBy={`${id}-title`}>
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className={cn('lg:col-span-7', reverse && 'lg:order-2')}>
          <div className="rounded-3xl bg-paper p-4 sm:p-6 [section.bg-paper_&]:bg-white">
            {main && <Shot image={main} className="aspect-[16/10]" />}
            {more.length > 0 && (
              <div className={cn('mt-4 grid gap-4', more.length > 1 ? 'grid-cols-2' : 'grid-cols-1')}>
                {more.map((img) => (
                  <Shot key={img.src} image={img} className="aspect-[16/10]" />
                ))}
              </div>
            )}
          </div>
        </Reveal>

        <Reveal delay={100} className={cn('lg:col-span-5', reverse && 'lg:order-1')}>
          <p className="text-label uppercase text-brand">{kicker}</p>
          <h2 id={`${id}-title`} className="mt-4 text-title">
            <span className="block text-base font-semibold tracking-normal text-muted">{title}</span>
            <span className="mt-2 block">{headline}</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed">{description}</p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {list.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[15px] text-ink">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          {aside}
          {footer && <div className="mt-9 flex flex-wrap gap-3">{footer}</div>}
        </Reveal>
      </div>
    </Section>
  );
}
