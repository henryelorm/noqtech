import type { Metadata } from 'next';
import { COMPANY, PRODUCTS, SERVICES, SOCIALS } from './constants';
import { absoluteUrl, SITE_URL } from './site';
import type { Product } from './types';

/* ------------------------------------------------------------------ */
/* Page metadata                                                       */
/* ------------------------------------------------------------------ */

/**
 * Complete per-page metadata: title, description, canonical URL on the official
 * domain, and matching Open Graph / Twitter previews (so a shared link shows this
 * page's title, not the homepage's).
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  /** Use the title as-is instead of appending " | NoqTech" */
  absoluteTitle?: boolean;
}): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = absoluteTitle ? title : `${title} | ${COMPANY.name}`;
  // Set explicitly: a page-level openGraph object replaces the inherited one, image included
  const image = { url: absoluteUrl('/opengraph-image'), width: 1200, height: 630, alt: 'NoqTech — software development company in Ghana' };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      url,
      title: fullTitle,
      description,
      siteName: COMPANY.legalName,
      locale: 'en_GH',
      images: [image],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [image.url] },
  };
}

/* ------------------------------------------------------------------ */
/* Structured data (schema.org JSON-LD)                                */
/* ------------------------------------------------------------------ */

const ORG_ID = `${SITE_URL}#organization`;

export function organizationSchema() {
  const sameAs = SOCIALS.map((s) => s.href).filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: COMPANY.legalName,
    alternateName: COMPANY.name,
    url: SITE_URL,
    logo: absoluteUrl('/logo.svg'),
    email: COMPANY.email,
    description:
      'Software development company in Ghana building websites, web and mobile apps, AI tools, games and management systems for organisations across Africa.',
    address: { '@type': 'PostalAddress', addressCountry: 'GH' },
    areaServed: [
      { '@type': 'Country', name: 'Ghana' },
      { '@type': 'Place', name: 'Africa' },
    ],
    // Email only — NoqTech does not publish a phone number
    contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: COMPANY.email, availableLanguage: 'English', areaServed: 'GH' },
    knowsAbout: SERVICES.map((s) => s.name).concat('Church management software'),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}#website`,
    url: SITE_URL,
    name: COMPANY.name,
    inLanguage: 'en-GH',
    publisher: { '@id': ORG_ID },
  };
}

/** Breadcrumb trail for an inner page, e.g. [['Products', '/products/'], ['Sonora Studio', '/products/sonora-studio/']] */
export function breadcrumbSchema(trail: [name: string, path: string][]) {
  const items: [string, string][] = [['Home', '/'], ...trail];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absoluteUrl(path) })),
  };
}

/** A NoqTech product as a SoftwareApplication. No prices or ratings are claimed. */
export function softwareSchema(p: Product) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${absoluteUrl(`/products/${p.id}/`)}#software`,
    name: p.name,
    description: p.description,
    applicationCategory: p.schemaCategory,
    operatingSystem: 'Web browser',
    url: absoluteUrl(`/products/${p.id}/`),
    ...(p.link ? { sameAs: p.link.href } : {}),
    featureList: p.features,
    ...(p.images.length ? { screenshot: p.images.map((img) => absoluteUrl(img.src)) } : {}),
    publisher: { '@id': ORG_ID },
    creator: { '@id': ORG_ID },
  };
}

export function servicesSchema() {
  return SERVICES.map((s) => ({
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${absoluteUrl('/services/')}#${s.id}`,
    name: s.name,
    serviceType: s.name,
    description: s.description,
    provider: { '@id': ORG_ID },
    areaServed: [
      { '@type': 'Country', name: 'Ghana' },
      { '@type': 'Place', name: 'Africa' },
    ],
    url: absoluteUrl(`/services/#${s.id}`),
  }));
}

export function productListSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'NoqTech products',
    itemListElement: PRODUCTS.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: absoluteUrl(`/products/${p.id}/`), name: p.name })),
  };
}
