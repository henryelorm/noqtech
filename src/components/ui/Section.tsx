import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Page-width container. */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12', className)}>{children}</div>;
}

const TONES = {
  white: 'bg-surface text-body',
  paper: 'bg-paper text-body',
  ink: 'bg-ink text-white/75 [&_h2]:text-white [&_h3]:text-white',
  brand: 'bg-brand text-white/80 [&_h2]:text-white [&_h3]:text-white',
} as const;

/** Full-bleed band with generous vertical space: one idea per section. */
export function Section({
  children,
  id,
  tone = 'white',
  className,
  containerClassName,
  labelledBy,
}: {
  children: ReactNode;
  id?: string;
  tone?: keyof typeof TONES;
  className?: string;
  containerClassName?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn('w-full py-20 sm:py-28 lg:py-36', TONES[tone], className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

/** Small label above a heading. */
export function Kicker({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('text-label uppercase text-brand', className)}>{children}</p>;
}

/** Marks an element for the subtle scroll reveal (see RevealObserver). */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = 'div',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'li' | 'figure' | 'article';
}) {
  return (
    <Tag data-reveal="" className={className} style={delay ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined}>
      {children}
    </Tag>
  );
}
