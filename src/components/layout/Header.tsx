'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY, NAV_LINKS } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { ButtonLink } from '@/components/ui/Button';
import { Logo } from './Logo';

/** Pages that open with a dark video hero (header sits transparent over it). Privacy and 404 are light. */
const DARK_HERO = [/^\/$/, /^\/products(\/[^/]+)?$/, /^\/services$/, /^\/our-work$/, /^\/about$/, /^\/contact$/];

function hasDarkHero(pathname: string) {
  const path = pathname.replace(/\/$/, '') || '/';
  return DARK_HERO.some((re) => re.test(path));
}

function isActive(pathname: string, href: string) {
  const path = pathname.replace(/\/$/, '') || '/';
  return path === href || path.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const darkHero = hasDarkHero(pathname);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    document.body.style.overflow = 'hidden';
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      toggle?.focus();
    };
  }, [open]);

  // Transparent with white text over dark video heroes; solid once scrolled and on light pages
  const overVideo = darkHero && !scrolled && !open;

  return (
    <>
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        overVideo ? 'bg-transparent text-white' : 'border-b border-line bg-white/95 text-ink backdrop-blur-md',
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8 md:h-20 lg:px-12">
        <Logo inverse={overVideo} />

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'text-[15px] font-medium transition-opacity',
                  active ? 'underline decoration-2 underline-offset-8' : 'opacity-80 hover:opacity-100',
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink href="/products" size="sm" variant={overVideo ? 'outline-light' : 'secondary'} className="hidden xl:inline-flex">
            See our products
          </ButtonLink>
          <ButtonLink href="/contact" size="sm" variant={overVideo ? 'light' : 'primary'} className="hidden sm:inline-flex">
            Start a project
          </ButtonLink>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-black/5 lg:hidden"
          >
            {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>

      {/*
        Mobile menu — rendered outside <header> on purpose: the header's backdrop-filter
        creates a containing block, which would trap this fixed panel inside the 64px bar.
      */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-16 z-50 overflow-y-auto bg-white text-ink md:top-20 lg:hidden"
      >
        <nav aria-label="Mobile" className="mx-auto flex max-w-[1320px] flex-col px-5 pb-10 pt-4 sm:px-8">
          {NAV_LINKS.map((link, i) => (
            <Link
              key={link.href}
              ref={i === 0 ? firstLinkRef : undefined}
              onClick={() => setOpen(false)}
              href={link.href}
              aria-current={isActive(pathname, link.href) ? 'page' : undefined}
              className="border-b border-line py-5 font-display text-3xl font-bold tracking-tight aria-[current=page]:text-brand"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-8 flex flex-col gap-3">
            <ButtonLink href="/contact" size="lg" fullWidth onClick={() => setOpen(false)}>
              Start a project
            </ButtonLink>
            <ButtonLink href="/products" size="lg" variant="secondary" fullWidth onClick={() => setOpen(false)}>
              See our products
            </ButtonLink>
          </div>
          <a href={`mailto:${COMPANY.email}`} className="mt-6 text-center text-sm text-body underline-offset-4 hover:underline">
            {COMPANY.email}
          </a>
        </nav>
      </div>
    </>
  );
}
