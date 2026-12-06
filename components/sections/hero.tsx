import { useTranslations } from "next-intl";
import { OfferStart, ReassuranceChips } from "@/components/form/offer-start";
import { Container } from "@/components/ui/container";
import { Stars } from "@/components/ui/stars";
import { Highlight, Reveal } from "./hero-intro";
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
          <Reveal order={0} className="mb-6 flex justify-center">
            <p className="chip-glow inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-[13px] font-medium text-heading md:text-sm">
              <span aria-hidden className="relative flex size-2">
                <span className="absolute inset-0 rounded-full bg-primary opacity-60 motion-safe:animate-ping" />
                <span className="relative size-2 rounded-full bg-primary" />
              </span>
              {t("eyebrow")}
            </p>
          </Reveal>
          <h1 className="text-[40px] font-semibold leading-[1.08] tracking-[-0.02em] text-balance md:text-[64px]">
            {t.rich("title", { hl: (chunks) => <Highlight>{chunks}</Highlight> })}
          </h1>
          <Reveal order={1}>
            <p className="mx-auto mt-5 max-w-[640px] text-[18px] leading-[1.55] md:text-[20px]">{t("lead")}</p>
          </Reveal>
          <Reveal order={2} className="mt-8 flex justify-center">
            <OfferStart shine />
          </Reveal>
          <Reveal order={3}>
            <ReassuranceChips />
          </Reveal>
        </div>
        <HeroScenes />
      </Container>
    </section>
  );
}
