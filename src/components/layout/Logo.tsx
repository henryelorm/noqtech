import Link from 'next/link';
import { asset, cn } from '@/lib/utils';

/** Open-door mark (public/logo.svg) + wordmark. `inverse` = white wordmark for dark backgrounds. */
export function Logo({ className, inverse = false }: { className?: string; inverse?: boolean }) {
  return (
    <Link href="/" className={cn('group inline-flex items-center gap-2.5', className)} aria-label="NoqTech — home">
      {/* eslint-disable-next-line @next/next/no-img-element -- tiny static SVG shared by header and footer */}
      <img src={asset('/logo.svg')} alt="" width={36} height={36} className="h-9 w-9 shrink-0 rounded-[10px]" />
      <span className={cn('font-display text-[22px] font-bold tracking-tight transition-colors', inverse ? 'text-white' : 'text-ink')}>
        NoqTech
      </span>
    </Link>
  );
}
