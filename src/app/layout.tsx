import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Inter } from 'next/font/google';
import { COMPANY, PRODUCTS } from '@/lib/constants';
import { SITE_URL } from '@/lib/site';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { RevealObserver } from '@/components/layout/RevealObserver';
import '@/styles/globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const bricolage = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage', display: 'swap', weight: ['600', '700', '800'] });


const DESCRIPTION =
  'NoqTech is a software development company in Ghana. We build websites, web apps and management systems — including a church management system — for churches, schools, businesses and NGOs across Africa.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'NoqTech | Software development company in Ghana',
    template: '%s | NoqTech',
  },
  description: DESCRIPTION,
  keywords: [
    'software development company Ghana',
    'church management system Ghana',
    'web developers Accra',
    'website design Ghana',
    'management system Ghana',
    'NoqTech',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_GH',
    siteName: COMPANY.legalName,
    title: 'NoqTech | Software development company in Ghana',
    description: DESCRIPTION,
  },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: './' },
};

export const viewport: Viewport = {
  themeColor: '#151722',
  width: 'device-width',
  initialScale: 1,
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: COMPANY.legalName,
  url: SITE_URL,
  logo: `${SITE_URL}logo.svg`,
  email: COMPANY.email,
  description: DESCRIPTION,
  areaServed: ['Ghana', 'Africa'],
  address: { '@type': 'PostalAddress', addressCountry: 'GH' },
  makesOffer: PRODUCTS.map((p) => ({ '@type': 'Offer', itemOffered: { '@type': 'SoftwareApplication', name: p.name } })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GH" className={`${inter.variable} ${bricolage.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand focus:px-5 focus:py-2.5 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <RevealObserver />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      </body>
    </html>
  );
}
