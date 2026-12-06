"use client";

import { useLocale, useTranslations } from "next-intl";
import { useId, useState } from "react";
import { controlVariants, Field, FieldDescription, Input, Label } from "@/components/ui/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Container } from "@/components/ui/container";
import { DarkButtonLink } from "@/components/ui/dark-button";
import { cn } from "@/lib/utils";
import { conditions, estimate, regions, type Condition, type Region } from "@/lib/valuation";

// Indicative range from four inputs; the button carries the figures into the offer form.
export function ValuationCalculator() {
  const t = useTranslations("Calculator");
  const locale = useLocale();
  const id = useId();
  const [units, setUnits] = useState("6");
  const [rent, setRent] = useState("54000");
  const [region, setRegion] = useState<Region>("nrw");
  const [condition, setCondition] = useState<Condition>("average");

  const range = estimate(Number(rent), region, condition);
  const money = new Intl.NumberFormat(locale === "nl" ? "nl-NL" : "en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  const unitCount = Math.max(1, Math.round(Number(units) || 1));

  return (
    <section className="py-18 md:py-30">
      <Container className="grid gap-4 lg:grid-cols-12">
        <div data-reveal="left" className="rounded-card border border-border p-6 md:p-10 lg:col-span-7">
          <p className="mb-4 text-sm font-semibold tracking-[0.02em] text-primary">{t("eyebrow")}</p>
          <h2 className="text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] md:text-[44px]">{t("title")}</h2>
          <p className="mt-5 max-w-[560px] text-[18px] leading-[1.55]">{t("intro")}</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <Field>
              <Label htmlFor={`${id}-units`}>{t("units")}</Label>
              <Input id={`${id}-units`} type="number" inputMode="numeric" min={1} max={500} value={units} onChange={(e) => setUnits(e.target.value)} />
            </Field>
            <Field>
              <Label htmlFor={`${id}-rent`}>{t("rent")}</Label>
              <Input
                id={`${id}-rent`}
                type="number"
                inputMode="numeric"
                min={0}
                step={1000}
                value={rent}
                onChange={(e) => setRent(e.target.value)}
                aria-describedby={`${id}-rent-hint`}
              />
              <FieldDescription id={`${id}-rent-hint`}>{t("rentHint")}</FieldDescription>
            </Field>
            <Field className="sm:col-span-2">
              <Label htmlFor={`${id}-region`}>{t("region")}</Label>
              <Select value={region} onValueChange={(v) => setRegion(v as Region)}>
                <SelectTrigger id={`${id}-region`} className={cn(controlVariants(), "w-full")}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(Object.keys(regions) as Region[]).map((r) => (
                    <SelectItem key={r} value={r}>
                      {t(`regions.${r}`)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field className="sm:col-span-2">
              <Label htmlFor={`${id}-condition`}>{t("condition")}</Label>
              <Select value={condition} onValueChange={(v) => setCondition(v as Condition)}>
                <SelectTrigger id={`${id}-condition`} className={cn(controlVariants(), "w-full")}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(Object.keys(conditions) as Condition[]).map((c) => (
                    <SelectItem key={c} value={c}>
                      {t(`conditions.${c}`)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>
        </div>
        <div data-reveal="right" className="flex flex-col rounded-card bg-accent p-6 md:p-10 lg:col-span-5">
          <p className="text-sm font-semibold text-primary">{t("result")}</p>
          <output htmlFor={`${id}-units ${id}-rent ${id}-region ${id}-condition`} aria-live="polite" className="mt-6 block">
            {range ? (
              <>
                <span className="grid gap-3">
                  {([["low", range.low], ["high", range.high]] as const).map(([k, v]) => (
                    <span key={k} className="flex items-baseline justify-between gap-4">
                      <span className="text-[15px] font-medium text-muted-foreground">{t(k)}</span>
                      <span className="font-heading text-[30px] font-semibold leading-none tracking-[-0.02em] text-heading md:text-[38px]">
                        {money.format(v)}
                      </span>
                    </span>
                  ))}
                </span>
                <span aria-hidden className="relative mt-5 block h-2 rounded-full bg-background">
                  <span className="absolute inset-y-0 left-[12%] right-[12%] rounded-full bg-primary" />
                  <span className="absolute top-1/2 left-[12%] size-4 -translate-1/2 rounded-full border-[3px] border-primary bg-background" />
                  <span className="absolute top-1/2 right-[12%] size-4 translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-primary bg-background" />
                </span>
                <span className="mt-6 block border-t border-primary/15 pt-4 text-[15px] text-heading">
                  {t("perUnit", { amount: money.format(Math.round((range.low + range.high) / 2 / unitCount / 1000) * 1000) })}
                </span>
              </>
            ) : (
              <span className="text-heading">{t("empty")}</span>
            )}
          </output>
          <DarkButtonLink
            href={{ pathname: "/request-an-offer", query: { units: String(unitCount), annual_rent: String(Math.max(0, Math.round(Number(rent) || 0))) } }}
            className="mt-8 h-auto min-h-14 self-start py-2 text-[16px] leading-snug"
          >
            {t("cta")}
          </DarkButtonLink>
          <p className="mt-auto pt-8 text-sm font-medium text-muted-foreground">{t("note")}</p>
        </div>
      </Container>
    </section>
  );
}
