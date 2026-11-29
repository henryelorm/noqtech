import { ArrowRight } from 'lucide-react';
import { HERO } from '@/lib/constants';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Section';
import { BackgroundVideo } from './BackgroundVideo';

/** Full-screen homepage hero over a muted loop of real NoqTech product screens. */
export function HeroVideo() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate flex h-[100svh] min-h-[640px] items-end overflow-hidden bg-ink text-white">
      <BackgroundVideo name="hero-bg" label="background video" />
      <Container className="pb-16 pt-32 sm:pb-24">
        <p className="mb-5 text-label uppercase text-white/75">Software development · Ghana</p>
        <h1 id="hero-title" className="max-w-[12ch] text-hero text-white">
          {HERO.headline}
        </h1>
        <p className="mt-6 max-w-xl text-lead text-white/80">{HERO.line}</p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <ButtonLink href="/contact" size="lg" variant="light">
            Start a project <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
