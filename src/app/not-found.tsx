import { ArrowLeft } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Section';

export default function NotFound() {
  return (
    <section className="bg-surface pb-24 pt-40">
      <Container>
        <p className="text-label uppercase text-brand">404</p>
        <h1 className="mt-5 max-w-[14ch] text-hero">This page doesn’t exist.</h1>
        <p className="mt-6 text-lead">The link may be broken, or the page may have moved.</p>
        <ButtonLink href="/" size="lg" className="mt-10">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to home
        </ButtonLink>
      </Container>
    </section>
  );
}
