import { useTranslations } from "next-intl";
import { OfferStart, ReassuranceChips } from "@/components/form/offer-start";
import { Container } from "@/components/ui/container";
import { Stars } from "@/components/ui/stars";
import { HeroScenes } from "./hero-scenes";

// Centred headline + offer start; fine-line background with parallax; stars at night.
export function Hero() {
  const t = useTranslations("Hero");

  return (
    <section className="hero-night relative isolate overflow-hidden pt-10 pb-18 md:pt-12 md:pb-24">
      <Stars />
      <div aria-hidden className="hero-lines pointer-events-none absolute inset-x-0 -top-30 -z-10 h-[1100px]" />
      <Container>
        <div className="mx-auto max-w-[880px] text-center">
          <h1 className="text-[40px] font-semibold leading-[1.05] tracking-[-0.02em] text-balance md:text-[64px]">
            {t("title")}
          </h1>
          <p className="mx-auto mt-5 max-w-[640px] text-[18px] leading-[1.55] md:text-[20px]">{t("lead")}</p>
          <div className="mt-8 flex justify-center">
            <OfferStart />
          </div>
          <ReassuranceChips />
        </div>
        <HeroScenes />
      </Container>
    </section>
  );
}
