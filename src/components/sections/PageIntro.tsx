import type { ReactNode } from 'react';
import { Container, Reveal } from '@/components/ui/Section';
import { BackgroundVideo, type VideoName } from './BackgroundVideo';

/**
 * Inner-page hero: one big headline and a single line, over a muted background video.
 * Buttons passed as children should use the `light` / `outline-light` variants.
 */
export function PageIntro({
  kicker,
  title,
  line,
  video,
  children,
}: {
  kicker: string;
  title: string;
  line: string;
  video: VideoName;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate flex min-h-[72svh] items-end overflow-hidden bg-ink text-white">
      <BackgroundVideo name={video} label="background video" />
      <Container className="pb-16 pt-36 sm:pb-24 sm:pt-44">
        <Reveal>
          <p className="text-label uppercase text-white/75">{kicker}</p>
          <h1 className="mt-5 max-w-[16ch] text-hero text-white">{title}</h1>
          <p className="mt-7 max-w-2xl text-lead text-white/80">{line}</p>
          {children && <div className="mt-10 flex flex-wrap gap-3">{children}</div>}
        </Reveal>
      </Container>
    </section>
  );
}
