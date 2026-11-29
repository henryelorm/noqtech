import type { Metadata } from 'next';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Mail } from 'lucide-react';
import { COMPANY } from '@/lib/constants';
import { Container, Reveal } from '@/components/ui/Section';
import { ContactForm } from '@/components/sections/ContactForm';
import { SocialLinks } from '@/components/layout/SocialLinks';

export const metadata: Metadata = pageMetadata({
  title: 'Contact NoqTech — start a project',
  description:
    'Start a project with NoqTech, a software development company in Ghana. Send a message through our contact form and we reply within 24 hours.',
  path: '/contact/',
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([['Contact', '/contact/']])} />
    <section className="bg-surface pb-24 pt-32 sm:pb-32 sm:pt-44">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="text-label uppercase text-brand">Contact</p>
            <h1 className="mt-5 text-hero">Start a project.</h1>
            <p className="mt-7 max-w-md text-lead">Tell us what you need. We reply {COMPANY.responseTime}.</p>

            <div className="mt-12 space-y-8 border-t border-line pt-10">
              <div>
                <p className="text-sm font-semibold text-ink">Prefer email?</p>
                <a href={`mailto:${COMPANY.email}`} className="mt-2 inline-flex items-center gap-2 text-lg font-semibold text-brand underline-offset-4 hover:underline">
                  <Mail className="h-5 w-5" aria-hidden="true" /> {COMPANY.email}
                </a>
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">Or send us a DM</p>
                <SocialLinks tone="light" className="mt-3" />
              </div>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </Container>
    </section>
    </>
  );
}
