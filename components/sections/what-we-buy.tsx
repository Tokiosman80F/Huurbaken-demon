import { ArrowRightOutlined, Buildings1Outlined } from "@lineiconshq/free-icons";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const situations = [
  ["apartment", "buy-apartment", "md:col-span-2 md:row-span-2"],
  ["building", "buy-building", "md:col-span-2"],
  ["mixedUse", "buy-mixed-use", ""],
  ["inherited", "buy-inherited", ""],
  ["arrears", "buy-arrears", ""],
  ["renovation", "buy-renovation", "md:col-span-2"],
] as const;

// Bento of photo tiles with the text on the photo, ending in a green "get an offer" tile.
export function SituationGrid() {
  const t = useTranslations("WhatWeBuy");
  const cta = useTranslations("Header")("cta");
  return (
    <div className="mt-10 grid auto-rows-[240px] gap-4 sm:grid-cols-2 md:mt-16 md:auto-rows-[260px] md:grid-cols-4">
      {situations.map(([key, file, span]) => {
        const big = key === "apartment";
        return (
          <article key={key} className={cn("relative overflow-hidden rounded-card", span, big && "sm:col-span-2")}>
            <Image src={`/images/${file}.webp`} alt="" fill sizes={big ? "(min-width: 768px) 600px, 100vw" : "(min-width: 768px) 300px, 100vw"} className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-[rgb(18_26_23/0.82)] via-[rgb(18_26_23/0.25)] to-transparent" />
            <div className={cn("absolute inset-x-0 bottom-0 text-white", big ? "p-6 md:p-8" : "p-6")}>
              <h3 className={cn("font-medium leading-tight text-white", big ? "text-[24px] md:text-[30px]" : "text-[22px]")}>{t(`cards.${key}.title`)}</h3>
              <p className={cn("mt-2 leading-snug text-white/85", big ? "max-w-[420px] md:text-[17px]" : "text-[15px]")}>{t(`cards.${key}.body`)}</p>
            </div>
          </article>
        );
      })}
      <Link
        href="/request-an-offer"
        className="flex flex-col justify-between rounded-card bg-brand-grad p-6 outline-none transition hover:brightness-110 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <Icon icon={Buildings1Outlined} size={32} />
        <span>
          <span className="block font-heading text-[22px] font-medium leading-tight">{cta}</span>
          <span className="mt-3 inline-flex items-center gap-2 text-[15px] text-white/85">
            {t("more")}
            <Icon icon={ArrowRightOutlined} size={16} />
          </span>
        </span>
      </Link>
    </div>
  );
}

export function WhatWeBuy() {
  const t = useTranslations("WhatWeBuy");
  return (
    <section className="bg-muted py-18 md:py-30">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
          <div className="max-w-[720px]">
            <p className="mb-4 text-sm font-semibold tracking-[0.02em] text-primary">{t("eyebrow")}</p>
            <h2 className="text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] md:text-[44px]">{t("title")}</h2>
            <p className="mt-5 max-w-[640px] text-[18px] leading-[1.55] md:text-[20px]">{t("intro")}</p>
          </div>
          <ArrowLink href="/what-we-buy" className="shrink-0">
            {t("more")}
          </ArrowLink>
        </div>
        <SituationGrid />
      </Container>
    </section>
  );
}
