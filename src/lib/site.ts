/**
 * The one official address search engines should treat as the original.
 * Both hosts (Vercel and the GitHub Pages copy) point canonical URLs, social
 * previews, the sitemap and structured data here, so ranking isn't split
 * between duplicate copies. Change it once if NoqTech moves to a custom domain.
 */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://noqtech.vercel.app/';

/** Absolute URL on the official domain for a site path, e.g. absoluteUrl('/products/') */
export function absoluteUrl(path = '/') {
  return new URL(path.replace(/^\//, ''), SITE_URL).toString();
}
