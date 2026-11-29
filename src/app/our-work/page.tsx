import type { Metadata } from 'next';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { FLAGSHIP_PRODUCTS } from '@/lib/constants';
import { MoreProjects } from '@/components/sections/MoreProjects';
import { ButtonLink } from '@/components/ui/Button';
import { PageIntro } from '@/components/sections/PageIntro';
import { Feature } from '@/components/sections/Feature';
import { ClosingCta } from '@/components/sections/Blocks';

export const metadata: Metadata = pageMetadata({
  title: 'Our work: software built in Ghana',
  description:
    'See software NoqTech has designed and built in Ghana: a church management system, the Sonora Studio music app and the NoqTech Opportunities platform.',
  path: '/our-work/',
});

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([['Work', '/our-work/']])} />
      <PageIntro video="hero-rows" kicker="Work" title="Real software, in use today." line="A closer look at what we have designed, built and launched." />
      {FLAGSHIP_PRODUCTS.map((p, i) => (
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
          footer={p.link && <ButtonLink href={p.link.href}>{p.link.label}</ButtonLink>}
        />
      ))}
      <MoreProjects tone="paper" />
      <ClosingCta />
    </>
  );
}
