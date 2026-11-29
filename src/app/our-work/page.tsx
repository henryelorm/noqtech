import type { Metadata } from 'next';
import { PRODUCTS } from '@/lib/constants';
import { ButtonLink } from '@/components/ui/Button';
import { PageIntro } from '@/components/sections/PageIntro';
import { Feature } from '@/components/sections/Feature';
import { ClosingCta } from '@/components/sections/Blocks';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Software NoqTech has designed and built in Ghana: a church management system, Sonora Studio and NoqTech Opportunities.',
  alternates: { canonical: './' },
};

export default function WorkPage() {
  return (
    <>
      <PageIntro kicker="Work" title="Real software, in use today." line="A closer look at what we have designed, built and launched." />
      {PRODUCTS.map((p, i) => (
        <Feature
          key={p.id}
          id={`work-${p.id}`}
          kicker={p.kind}
          title={p.name}
          headline={p.oneLiner}
          description={p.description}
          list={p.features.slice(0, 4)}
          images={p.images}
          reverse={i % 2 === 1}
          tone={i % 2 === 0 ? 'paper' : 'white'}
          aside={
            <p className="mt-7 text-sm text-muted">
              <span className="font-semibold text-ink">Built with:</span> {p.builtWith.join(', ')}
            </p>
          }
          footer={<ButtonLink href={p.link.href}>{p.link.label}</ButtonLink>}
        />
      ))}
      <ClosingCta />
    </>
  );
}
