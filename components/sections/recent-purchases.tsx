"use client";

import { MapMarker1Outlined } from "@lineiconshq/free-icons";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { purchases } from "@/lib/purchases";

// Leaflet needs the browser; it loads only when the section comes near the viewport.
const PurchasesMap = dynamic(() => import("./purchases-map"), { ssr: false });

export function RecentPurchases() {
  const t = useTranslations("Purchases");
  const locale = useLocale();
  const mapBox = useRef<HTMLDivElement>(null);
  const [showMap, setShowMap] = useState(false);
  const money = new Intl.NumberFormat(locale === "nl" ? "nl-NL" : "en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setShowMap(true), io.disconnect()), { rootMargin: "400px" });
    if (mapBox.current) io.observe(mapBox.current);
    return () => io.disconnect();
  }, []);

  const labels = Object.fromEntries(purchases.map((p) => [p.id, `${t(`items.${p.id}.city`)}: ${money.format(p.price)}`]));

  return (
    <section className="py-18 md:py-30">
      <Container>
        <div className="max-w-[720px]">
          <p className="mb-4 text-sm font-semibold tracking-[0.02em] text-primary">{t("eyebrow")}</p>
          <h2 data-reveal="text" className="text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] md:text-[44px]">{t("title")}</h2>
          <p className="mt-5 max-w-[640px] text-[18px] leading-[1.55] md:text-[20px]">{t("intro")}</p>
        </div>
        <div className="mt-10 grid gap-4 md:mt-16 lg:grid-cols-12">
          <div
            ref={mapBox}
            role="region"
            aria-label={t("mapLabel")}
            className="relative isolate h-[360px] overflow-hidden rounded-card border border-border bg-muted md:h-[520px] lg:sticky lg:top-24 lg:col-span-5 lg:h-[640px]"
          >
            {showMap && <PurchasesMap labels={labels} />}
          </div>
          <ul data-reveal="right" className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {purchases.map((p) => (
              <li key={p.id} className="overflow-hidden rounded-card border border-border bg-background">
                <Image src={`/images/${p.image}.webp`} alt="" width={600} height={360} sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw" className="aspect-[5/3] w-full object-cover" />
                <div className="p-5">
                  <p className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                    <Icon icon={MapMarker1Outlined} size={16} className="text-primary" />
                    {t(`items.${p.id}.city`)}
                  </p>
                  <p className="mt-2 font-heading text-[26px] font-semibold leading-none tracking-[-0.02em] text-heading tabular-nums">{money.format(p.price)}</p>
                  <p className="mt-2 text-[15px] text-heading">{t(`items.${p.id}.type`)}</p>
                  <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[13px] text-muted-foreground">
                    <span>{t("units", { count: p.units })}</span>
                    <span aria-hidden>·</span>
                    <span>{t("weeks", { count: p.weeks })}</span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-8 text-sm font-medium text-muted-foreground">{t("note")}</p>
      </Container>
    </section>
  );
}
