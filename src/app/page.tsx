import { MID_CTA } from '@/lib/constants';
import { HeroVideo } from '@/components/sections/HeroVideo';
import { ProductsShowcase, Testimonial, WhatWeBuild } from '@/components/sections/HomeBlocks';
import { ClosingCta, CtaBand, HowItWorks, StatsBand, WhyNoqtech } from '@/components/sections/Blocks';

export default function HomePage() {
  return (
    <>
      <HeroVideo />
      <WhatWeBuild />
      <Testimonial />
      <HowItWorks />
      <CtaBand line={MID_CTA} />
      <WhyNoqtech tone="white" />
      <StatsBand />
      <ProductsShowcase />
      <ClosingCta />
    </>
  );
}
