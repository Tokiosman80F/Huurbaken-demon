"use client";

import { useLocale, useTranslations } from "next-intl";
import { useId, useState } from "react";
import { Field, FieldDescription, Input, Label, NativeSelect } from "@/components/ui/field";
import { Container } from "@/components/ui/container";
import { DarkButtonLink } from "@/components/ui/dark-button";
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
        <div className="rounded-card border border-border p-6 md:p-10 lg:col-span-7">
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
            <Field>
              <Label htmlFor={`${id}-region`}>{t("region")}</Label>
              <NativeSelect id={`${id}-region`} value={region} onChange={(e) => setRegion(e.target.value as Region)}>
                {(Object.keys(regions) as Region[]).map((r) => (
                  <option key={r} value={r}>
                    {t(`regions.${r}`)}
                  </option>
                ))}
              </NativeSelect>
            </Field>
            <Field>
              <Label htmlFor={`${id}-condition`}>{t("condition")}</Label>
              <NativeSelect id={`${id}-condition`} value={condition} onChange={(e) => setCondition(e.target.value as Condition)}>
                {(Object.keys(conditions) as Condition[]).map((c) => (
                  <option key={c} value={c}>
                    {t(`conditions.${c}`)}
                  </option>
                ))}
              </NativeSelect>
            </Field>
          </div>
        </div>
        <div className="flex flex-col rounded-card bg-accent p-6 md:p-10 lg:col-span-5">
          <p className="text-sm font-semibold text-primary">{t("result")}</p>
          <output htmlFor={`${id}-units ${id}-rent ${id}-region ${id}-condition`} aria-live="polite" className="mt-3 block">
            {range ? (
              <>
                <span className="block font-heading text-[34px] font-semibold leading-[1.05] tracking-[-0.02em] text-heading tabular-nums md:text-[44px]">
                  {money.format(range.low)}
                  <span className="text-muted-foreground"> – </span>
                  {money.format(range.high)}
                </span>
                <span className="mt-3 block text-[15px]">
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
