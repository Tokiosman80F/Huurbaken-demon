import { ClosingCta } from "@/components/sections/closing-cta";
import { FaqHome } from "@/components/sections/faq-home";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { OwnerStories } from "@/components/sections/owner-stories";
import { Pricing } from "@/components/sections/pricing";
import { Tenants } from "@/components/sections/tenants";
import { TimeToSale } from "@/components/sections/time-to-sale";
import { WhatWeBuy } from "@/components/sections/what-we-buy";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <OwnerStories />
      <HowItWorks />
      <TimeToSale />
      <Tenants />
      <WhatWeBuy />
      <Pricing />
      <FaqHome />
      <div className="pt-18 md:pt-30" />
      <ClosingCta />
    </main>
  );
}
