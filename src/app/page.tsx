import type { Metadata } from 'next';
import { MID_CTA } from '@/lib/constants';
import { pageMetadata } from '@/lib/seo';
import { HeroVideo } from '@/components/sections/HeroVideo';
import { ProductsShowcase, Testimonial, WhatWeBuild } from '@/components/sections/HomeBlocks';
import { MoreProjects } from '@/components/sections/MoreProjects';
import { ClientsBand } from '@/components/sections/ClientsBand';
import { ClosingCta, CtaBand, HowItWorks, StatsBand, WhyNoqtech } from '@/components/sections/Blocks';

export const metadata: Metadata = pageMetadata({
  title: 'Software development company in Ghana | NoqTech',
  description:
    'NoqTech builds websites, web and mobile apps, AI tools and management systems — including a church management system — for organisations in Ghana and Africa.',
  path: '/',
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <HeroVideo />
      <ClientsBand />
      <WhatWeBuild />
      <Testimonial />
      <HowItWorks />
      <CtaBand line={MID_CTA} />
      <WhyNoqtech tone="white" />
      <StatsBand />
      <ProductsShowcase />
      <MoreProjects />
      <ClosingCta />
    </>
  );
}
