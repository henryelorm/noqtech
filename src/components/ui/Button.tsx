import Link from 'next/link';
import { cva, type VariantProps } from 'class-variance-authority';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 disabled:pointer-events-none disabled:opacity-60',
  {
    variants: {
      variant: {
        /** Deep blue — the main action */
        primary: 'bg-brand text-white hover:bg-brand-hover active:bg-brand-active',
        /** Outlined, for light backgrounds */
        secondary: 'border border-ink/20 bg-transparent text-ink hover:border-ink/40 hover:bg-ink/[0.04]',
        /** White pill, for dark or brand backgrounds */
        light: 'bg-white text-ink hover:bg-white/90',
        /** Outlined white, for dark backgrounds and the video hero */
        'outline-light': 'border border-white/40 text-white hover:border-white hover:bg-white/10',
      },
      size: {
        sm: 'h-10 px-4 text-sm',
        md: 'h-12 px-6 text-[15px]',
        lg: 'h-14 px-8 text-base',
      },
      fullWidth: { true: 'w-full' },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

type Variants = VariantProps<typeof buttonVariants>;

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, Variants {}

export function Button({ className, variant, size, fullWidth, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant, size, fullWidth }), className)} {...props} />;
}

export interface ButtonLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>, Variants {
  href: string;
  children: ReactNode;
}

/** Link styled as a button. Internal paths use next/link; external URLs open in a new tab. */
export function ButtonLink({ href, className, variant, size, fullWidth, children, ...props }: ButtonLinkProps) {
  const classes = cn(buttonVariants({ variant, size, fullWidth }), className);
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (href.startsWith('mailto:')) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
