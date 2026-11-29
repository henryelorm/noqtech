import Link from 'next/link';
import { COMPANY, FLAGSHIP_PRODUCTS, SERVICES } from '@/lib/constants';
import { Container } from '@/components/ui/Section';
import { SocialLinks } from './SocialLinks';
import { Logo } from './Logo';

const GROUPS = [
  {
    title: 'Products',
    links: [...FLAGSHIP_PRODUCTS.map((p) => ({ label: p.name, href: `/products/${p.id}/` })), { label: 'Apps and games', href: '/products/#more-projects-title' }],
  },
  { title: 'Services', links: SERVICES.map((s) => ({ label: s.name, href: `/services#${s.id}` })) },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Work', href: '/our-work' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  { title: 'Legal', links: [{ label: 'Privacy policy', href: '/privacy' }] },
];

export function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo inverse />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed">
              Websites, apps, AI tools and management systems for organisations in {COMPANY.country} and across Africa.
            </p>
            <div className="mt-6 flex flex-col gap-1.5 text-[15px]">
              <a href={`mailto:${COMPANY.email}`} className="w-fit text-white underline-offset-4 hover:underline">
                {COMPANY.email}
              </a>
              <Link href="/contact" className="w-fit underline-offset-4 hover:text-white hover:underline">
                Send us a message
              </Link>
            </div>
            <SocialLinks className="mt-8" />
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            {GROUPS.map((g) => (
              <nav key={g.title} aria-label={g.title}>
                <p className="text-label uppercase text-white/60">{g.title}</p>
                <ul className="mt-4 space-y-3 text-[15px]">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="transition-colors hover:text-white">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-white/10 pt-8 text-sm text-white/60 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.
          </p>
          <p>Software development company in {COMPANY.country}</p>
        </div>
      </Container>
    </footer>
  );
}
