import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

const ROUTES = ['', 'products/', 'services/', 'our-work/', 'about/', 'contact/', 'privacy/'];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((r) => ({
    url: `${SITE_URL}${r}`,
    changeFrequency: 'monthly',
    priority: r === '' ? 1 : r === 'privacy/' ? 0.3 : 0.8,
  }));
}
