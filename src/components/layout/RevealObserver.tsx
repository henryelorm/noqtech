'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Subtle scroll reveals. Elements with [data-reveal] fade up once as they enter the
 * viewport. Hiding only starts after this runs (html.reveal-ready), so content is
 * always visible without JavaScript, and nothing animates for reduced-motion users.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const root = document.documentElement;
    const els = [...document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)')];
    // Anything already on screen shows immediately (no flash on first paint)
    const vh = window.innerHeight;
    els.forEach((el) => el.getBoundingClientRect().top < vh * 0.92 && el.classList.add('is-visible'));
    root.classList.add('reveal-ready');

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px -6% 0px', threshold: 0 },
    );
    els.forEach((el) => !el.classList.contains('is-visible') && io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
