import type { MetadataRoute } from 'next';
import { PRODUCTS } from '@/lib/constants';
import { absoluteUrl } from '@/lib/site';

export const dynamic = 'force-static';

/** Every indexable page on the official domain, with the build date as last-modified. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages: [string, number][] = [
    ['/', 1],
    ['/products/', 0.9],
    ...PRODUCTS.map((p): [string, number] => [`/products/${p.id}/`, 0.9]),
    ['/services/', 0.9],
    ['/our-work/', 0.7],
    ['/about/', 0.7],
    ['/contact/', 0.8],
    ['/privacy/', 0.2],
  ];
  return pages.map(([path, priority]) => ({ url: absoluteUrl(path), lastModified, changeFrequency: 'monthly', priority }));
}
