import type { Metadata } from 'next';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { COMPANY } from '@/lib/constants';
import { Container } from '@/components/ui/Section';

export const metadata: Metadata = pageMetadata({
  title: 'Privacy policy',
  description:
    'How NoqTech handles the information you send through this website’s contact form.',
  path: '/privacy/',
});

/* Describes only what this website actually does. Review with a legal adviser before relying on it. */
export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([['Privacy policy', '/privacy/']])} />
    <section className="bg-surface pb-24 pt-32 sm:pt-44">
      <Container className="max-w-3xl">
        <p className="text-label uppercase text-brand">Legal</p>
        <h1 className="mt-5 text-display">Privacy policy</h1>
        <div className="mt-10 space-y-6 text-lg leading-relaxed [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold">
          <p>
            This page explains what happens to information you share with {COMPANY.legalName} (“NoqTech”, “we”) through this website.
          </p>
          <h2>What we collect</h2>
          <p>
            When you use our contact form, we receive the details you enter: your name, email address, organisation (if given), the service you are
            interested in and your message. We do not ask for a phone number.
          </p>
          <h2>How we use it</h2>
          <p>We use these details only to reply to you and to discuss your project. We do not sell or share them for marketing.</p>
          <h2>Who processes it</h2>
          <p>
            Form messages are delivered to our inbox by Web3Forms, an email-forwarding service. The website is hosted on Vercel and GitHub Pages,
            which keep standard server logs.
          </p>
          <h2>Cookies and tracking</h2>
          <p>This website does not use advertising or analytics cookies. Fonts, images and video are served from this website itself.</p>
          <h2>Your choices</h2>
          <p>
            To see, correct or delete the information you have sent us, email{' '}
            <a href={`mailto:${COMPANY.email}`} className="font-semibold text-brand underline">
              {COMPANY.email}
            </a>
            .
          </p>
        </div>
      </Container>
    </section>
    </>
  );
}
