import type { Image } from '@/lib/types';
import { asset, cn } from '@/lib/utils';

/** A real product screenshot, framed with a soft shadow. Lazy-loaded by default. */
export function Shot({
  image,
  className,
  imgClassName,
  eager = false,
}: {
  image: Image;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}) {
  return (
    <div className={cn('overflow-hidden rounded-xl bg-white shadow-card ring-1 ring-black/5', className)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export; images are pre-compressed WebP */}
      <img
        src={asset(image.src)}
        alt={image.alt}
        width={1440}
        height={900}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={cn('h-full w-full object-cover object-left-top', imgClassName)}
      />
    </div>
  );
}
