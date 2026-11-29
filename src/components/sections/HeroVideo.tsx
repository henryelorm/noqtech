'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { HERO } from '@/lib/constants';
import { asset } from '@/lib/utils';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Section';

/**
 * Full-screen hero over a muted loop of real NoqTech product screens.
 * - First paint shows only the ~55 KB poster; video sources attach after hydration.
 * - Reduced-motion and Save-Data visitors keep the still image (no video download).
 * - Pauses when scrolled away; a pause/play control meets WCAG 2.2.2 for moving content.
 */
export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [paused, setPaused] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!reduceMotion && !saveData) setEnabled(true);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!enabled || !video) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused.current) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.1 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [enabled]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      video.play().catch(() => {});
      setPaused(false);
    } else {
      userPaused.current = true;
      video.pause();
      setPaused(true);
    }
  };

  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[640px] items-end overflow-hidden bg-ink text-white h-[100svh]">
      <video
        ref={videoRef}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        poster={asset('/videos/hero-bg-poster.webp')}
        muted
        loop
        playsInline
        autoPlay={enabled}
        preload={enabled ? 'auto' : 'none'}
        aria-hidden="true"
        tabIndex={-1}
      >
        {enabled && (
          <>
            <source src={asset('/videos/hero-bg.webm')} type="video/webm" />
            <source src={asset('/videos/hero-bg.mp4')} type="video/mp4" />
          </>
        )}
      </video>
      {/* Readability: darker on the left and bottom where the text sits */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/65 to-ink/25" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-ink/90 to-transparent" />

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

      {enabled && (
        <button
          type="button"
          onClick={toggle}
          aria-label={paused ? 'Play background video' : 'Pause background video'}
          className="absolute bottom-6 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/10 sm:right-8 lg:right-12"
        >
          {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
        </button>
      )}
    </section>
  );
}
