import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** Web app manifest: name, colours and icon when saved to a phone's home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'NoqTech — software development in Ghana',
    short_name: 'NoqTech',
    description: 'Websites, web apps and management systems for organisations in Ghana and across Africa.',
    start_url: `${base}/`,
    scope: `${base}/`,
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#151722',
    icons: [{ src: `${base}/logo.svg`, sizes: 'any', type: 'image/svg+xml', purpose: 'any' }],
  };
}
