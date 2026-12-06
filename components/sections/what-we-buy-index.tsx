"use client";

import { ArrowRightOutlined, MapMarker1Outlined } from "@lineiconshq/free-icons";
import { motion } from "motion/react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Tabs } from "radix-ui";
import { useState } from "react";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

// key, photo, property type the offer form is prefilled with (situations without one leave it open)
const items = [
  ["apartment", "buy-apartment", "apartment"],
  ["building", "buy-building", "apartment_building"],
  ["mixedUse", "buy-mixed-use", "mixed_use"],
  ["inherited", "buy-inherited", null],
  ["arrears", "buy-arrears", null],
  ["renovation", "buy-renovation", null],
] as const;
type Key = (typeof items)[number][0];

const ease = [0.22, 1, 0.36, 1] as const;
const nr = (i: number) => String(i + 1).padStart(2, "0");

// Homepage "What we buy": a numbered index of situations (Radix Tabs: arrow keys, hover on desktop)
// next to one large photo with a glass file card. The inner page keeps the photo bento.
export function WhatWeBuyIndex() {
  const t = useTranslations("WhatWeBuy");
  const regions = useTranslations("Calculator.regions");
  const [active, setActive] = useState<Key>("apartment");
  const i = items.findIndex(([k]) => k === active);
  const [, photo, type] = items[i];

  return (
    <section className="bg-muted py-18 md:py-30">
      <Container>
        <Tabs.Root value={active} onValueChange={(v) => setActive(v as Key)} orientation="vertical" className="grid gap-10 lg:grid-cols-12 lg:gap-6">
          <div data-reveal="left" className="min-w-0 lg:col-span-5">
            <p className="mb-4 text-sm font-semibold tracking-[0.02em] text-primary">{t("eyebrow")}</p>
            <h2 className="text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] md:text-[44px]">{t("title")}</h2>
            <p className="mt-5 max-w-[480px] text-[17px] leading-[1.55]">{t("intro")}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {(["nrw", "lower_saxony", "rhineland_palatinate"] as const).map((r) => (
                <li key={r} className="flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-sm font-medium text-heading">
                  <Icon icon={MapMarker1Outlined} size={14} className="text-primary" />
                  {regions(r)}
                </li>
              ))}
            </ul>

            <Tabs.List
              aria-label={t("index")}
              className="-mx-5 mt-10 flex snap-x gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] lg:mx-0 lg:mt-12 lg:block lg:overflow-visible lg:border-t lg:border-border lg:p-0"
            >
              {items.map(([key], n) => {
                const on = key === active;
                return (
                  <Tabs.Trigger
                    key={key}
                    value={key}
                    // pointermove, not mouseenter: scrolling rows under a still cursor must not switch them.
                    onPointerMove={(e) => e.pointerType === "mouse" && !on && setActive(key)}
                    className={cn(
                      "group relative flex shrink-0 snap-start items-center gap-4 rounded-full border px-4 py-2.5 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                      "lg:w-full lg:rounded-none lg:border-0 lg:border-b lg:border-border lg:px-0 lg:py-5 lg:pl-6",
                      on ? "border-primary bg-background lg:bg-transparent" : "border-border bg-background hover:border-primary/40 lg:bg-transparent",
                    )}
                  >
                    {on && (
                      <motion.span
                        layoutId="wwb-bar"
                        aria-hidden
                        className="absolute inset-y-3 left-0 hidden w-[3px] rounded-full bg-primary lg:block"
                        transition={{ duration: 0.35, ease }}
                      />
                    )}
                    <span className={cn("font-heading text-sm font-semibold tabular-nums transition-colors", on ? "text-primary" : "text-muted-foreground")}>{nr(n)}</span>
                    <span className="min-w-0 flex-1">
                      <span className={cn("block font-medium whitespace-nowrap transition-colors lg:text-[20px] lg:whitespace-normal", on ? "text-heading" : "text-foreground lg:text-muted-foreground lg:group-hover:text-heading")}>
                        {t(`cards.${key}.title`)}
                      </span>
                    </span>
                    <span className={cn("hidden rounded-full px-2.5 py-1 text-xs font-medium transition-colors lg:block", on ? "bg-accent text-primary" : "text-muted-foreground")}>
                      {t(`cards.${key}.tag`)}
                    </span>
                  </Tabs.Trigger>
                );
              })}
            </Tabs.List>
          </div>

          <div data-reveal="right" className="min-w-0 lg:sticky lg:top-24 lg:col-span-7 lg:self-start">
            {items.map(([key]) => (
              <Tabs.Content key={key} value={key} className="outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-[28px]">
                <div className="relative h-[460px] overflow-hidden rounded-[28px] md:h-[620px] lg:h-[min(620px,calc(100svh-9rem))]">
                  <motion.div
                    key={photo}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, ease }}
                  >
                    <Image src={`/images/${photo}.webp`} alt="" fill sizes="(min-width: 1024px) 700px, 100vw" className="object-cover" />
                  </motion.div>
                  <div aria-hidden className="absolute inset-0 bg-linear-to-t from-[rgb(18_26_23/0.55)] via-transparent to-transparent" />
                  <span className="absolute top-5 left-5 rounded-full bg-[rgb(18_26_23/0.55)] px-3 py-1.5 font-heading text-sm font-semibold text-white tabular-nums backdrop-blur-sm">
                    {nr(i)} / {nr(items.length - 1)}
                  </span>

                  <motion.div
                    key={key}
                    className="glass absolute inset-x-4 bottom-4 rounded-[20px] p-6 sm:inset-x-6 sm:bottom-6 md:right-auto md:max-w-[440px] md:p-7"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.08, ease }}
                  >
                    <span className="inline-block rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-primary">{t(`cards.${key}.tag`)}</span>
                    <h3 className="mt-3 text-[24px] font-medium leading-tight md:text-[28px]">{t(`cards.${key}.title`)}</h3>
                    <p className="mt-2 text-[16px] leading-[1.5]">{t(`cards.${key}.body`)}</p>
                    <Link
                      href={{ pathname: "/request-an-offer", query: type ? { type } : {} }}
                      className="mt-5 inline-flex items-center gap-2 font-medium text-primary outline-none hover:gap-3 focus-visible:underline"
                      style={{ transition: "gap 200ms" }}
                    >
                      {t("ctaFor")}
                      <Icon icon={ArrowRightOutlined} size={18} />
                    </Link>
                  </motion.div>
                </div>
              </Tabs.Content>
            ))}
            <ArrowLink href="/what-we-buy" className="mt-6">
              {t("more")}
            </ArrowLink>
          </div>
        </Tabs.Root>
      </Container>
    </section>
  );
}
