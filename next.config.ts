import type { NextConfig } from 'next';

// The same code deploys to two hosts:
// - GitHub Pages serves the site under /noqtech/ (https://henryelorm.github.io/noqtech/)
// - Vercel serves it from the domain root (Vercel sets VERCEL=1 during its builds)
// NEXT_PUBLIC_BASE_PATH / NEXT_PUBLIC_SITE_URL override either default (e.g. for a custom domain).
const onVercel = Boolean(process.env.VERCEL);

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? (onVercel ? '' : '/noqtech');

// SEO: both hosts declare the same official address (canonical URLs, social previews,
// sitemap), so search engines index one copy instead of splitting ranking between two.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://noqtech.vercel.app/';

const nextConfig: NextConfig = {
  output: 'export', // static HTML export; no server runtime needed on either host
  basePath,
  trailingSlash: true, // emit /about/index.html so static hosts serve clean URLs
  images: { unoptimized: true }, // the image optimizer needs a server
  env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_SITE_URL: siteUrl },
  // Inline the (small) stylesheet into each page: removes a render-blocking request on slow connections
  experimental: { inlineCss: true },
};

export default nextConfig;
