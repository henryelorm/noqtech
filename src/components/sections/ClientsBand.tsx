import { CLIENTS } from '@/lib/constants';
import { asset } from '@/lib/utils';
import { Container, Reveal } from '@/components/ui/Section';

/** Target logo area in px² (a 4.5:1 wordmark ends up ~44px tall, a square-ish mark ~80px). */
const LOGO_AREA = 8700;

/**
 * "Trusted by" row of client logos, each linking to the client's site.
 * A static row suits a short list; a moving marquee only reads well with five or more
 * logos (with two, it visibly repeats the same pair). Logos stay in full colour —
 * they are the clients' own brands.
 */
export function ClientsBand() {
  if (!CLIENTS.length) return null;
  return (
    <section aria-labelledby="clients-title" className="border-b border-line bg-surface py-12 sm:py-16">
      <Container>
        <Reveal className="flex flex-col gap-8 md:flex-row md:items-center md:gap-16">
          <h2 id="clients-title" className="shrink-0 font-sans text-label font-semibold uppercase text-muted">
            Trusted by
          </h2>
          <ul className="flex flex-wrap items-center gap-x-14 gap-y-8">
            {CLIENTS.map((c) => (
              <li key={c.name}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block opacity-90 transition-opacity hover:opacity-100 focus-visible:opacity-100"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset(c.logo)}
                    alt={`${c.name} (opens their website in a new tab)`}
                    width={c.width}
                    height={c.height}
                    loading="lazy"
                    decoding="async"
                    // Equal visual area, not equal height: square and wide logos then carry the same weight
                    style={{ height: Math.round(Math.sqrt(LOGO_AREA / (c.width / c.height))) }}
                    className="w-auto max-w-[70vw]"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
