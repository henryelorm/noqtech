'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Subtle scroll reveals. Elements with [data-reveal] fade up once as they reach the
 * viewport. Hiding only starts after this runs (html.reveal-ready), so content is
 * always visible without JavaScript, and nothing animates for reduced-motion users.
 *
 * Uses a frame-throttled position check on scroll/resize rather than
 * IntersectionObserver, which intermittently missed elements during fast scrolling
 * and could leave sections invisible. Every pending element is checked until shown.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    let pending = [...document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)')];
    let frame = 0;

    const check = () => {
      frame = 0;
      const trigger = window.innerHeight * 0.94;
      pending = pending.filter((el) => {
        // Anything that has reached the viewport, or been scrolled past, is shown
        if (el.getBoundingClientRect().top < trigger) {
          el.classList.add('is-visible');
          return false;
        }
        return true;
      });
      if (!pending.length) detach();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    const detach = () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('load', schedule);
    };

    check(); // reveal what is already on screen before hiding anything
    root.classList.add('reveal-ready');
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('load', schedule); // late-loading images can shift layout
    return () => {
      detach();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return null;
}
