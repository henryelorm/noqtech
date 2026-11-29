import type { Product } from '@/lib/types';
import { cn } from '@/lib/utils';
import { KeyIcon } from '@/components/icons/keys';
import { Shot } from './Shot';

/**
 * Branded cover for a project without screenshots yet: a flat dark panel with the
 * project's icon and name. Replace by adding screenshots to the product's `images`.
 */
export function BrandCover({ product, className, large = false }: { product: Product; className?: string; large?: boolean }) {
  return (
    <div
      role="img"
      aria-label={`${product.name} — ${product.kind}`}
      className={cn(
        'relative flex flex-col items-center justify-center gap-4 overflow-hidden rounded-xl bg-ink text-white',
        // Fine grid lines: texture without gradients or glows
        '[background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:36px_36px]',
        className,
      )}
    >
      <span className={cn('flex items-center justify-center rounded-2xl bg-brand', large ? 'h-24 w-24' : 'h-16 w-16')}>
        <KeyIcon name={product.icon} className={large ? 'h-11 w-11' : 'h-8 w-8'} strokeWidth={1.75} />
      </span>
      <span className={cn('font-display font-bold tracking-tight', large ? 'text-3xl' : 'text-xl')}>{product.name}</span>
      {product.status === 'in-development' && (
        <span className="rounded-full border border-white/25 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/80">In development</span>
      )}
    </div>
  );
}

/** First screenshot if there is one, otherwise the branded cover. */
export function ProjectMedia({ product, className, eager = false, large = false }: { product: Product; className?: string; eager?: boolean; large?: boolean }) {
  return product.images[0] ? (
    <Shot image={product.images[0]} eager={eager} className={className} imgClassName={product.id === 'wifi-speed-tester' ? 'object-center' : undefined} />
  ) : (
    <BrandCover product={product} className={className} large={large} />
  );
}
