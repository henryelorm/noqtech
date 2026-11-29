'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { asset } from '@/lib/utils';

/** Available hero loops in /public/videos (each has .webm, .mp4 and -poster.webp). */
export type VideoName = 'hero-bg' | 'hero-rows' | 'hero-network';

/**
 * Muted, looping background video for dark heroes.
 * - First paint shows only the small poster; sources attach after hydration.
 * - Reduced-motion and Save-Data visitors keep the still image (no video download).
 * - Pauses when scrolled away; a pause/play control meets WCAG 2.2.2 for moving content.
 * Place inside a `relative isolate` container.
 */
export function BackgroundVideo({ name, label }: { name: VideoName; label: string }) {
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
    userPaused.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
    setPaused(userPaused.current);
  };

  return (
    <>
      <video
        ref={videoRef}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        poster={asset(`/videos/${name}-poster.webp`)}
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
            <source src={asset(`/videos/${name}.webm`)} type="video/webm" />
            <source src={asset(`/videos/${name}.mp4`)} type="video/mp4" />
          </>
        )}
      </video>
      {/* Readability: darker on the left and bottom where text sits */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/65 to-ink/25" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-ink/90 to-transparent" />
      {enabled && (
        <button
          type="button"
          onClick={toggle}
          aria-label={paused ? `Play ${label}` : `Pause ${label}`}
          className="absolute bottom-6 right-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/10 sm:right-8 lg:right-12"
        >
          {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
        </button>
      )}
    </>
  );
}
