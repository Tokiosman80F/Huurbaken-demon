import { EuroOutlined, Hammer1Outlined, MapMarker1Outlined, UserMultiple4Outlined } from "@lineiconshq/free-icons";
import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

const factors = { rent: EuroOutlined, location: MapMarker1Outlined, condition: Hammer1Outlined, tenancy: UserMultiple4Outlined };
const rows = ["rent", "multiplier", "reference", "works", "risk", "offer"] as const;

// Bento: factor tiles, the worked example in a tall tile, the promise across the width.
export function Pricing() {
  const t = useTranslations("Calculation");
  return (
    <section className="py-18 md:py-30">
      <Container>
        <div className="max-w-[720px]">
          <p className="mb-4 text-sm font-semibold tracking-[0.02em] text-primary">{t("eyebrow")}</p>
          <h2 data-reveal="text" className="text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] md:text-[44px]">{t("title")}</h2>
          <p className="mt-5 max-w-[640px] text-[18px] leading-[1.55] md:text-[20px]">{t("intro")}</p>
        </div>
        <div className="mt-10 grid gap-4 md:mt-16 lg:grid-cols-12">
          <div data-reveal="left" className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {(Object.keys(factors) as (keyof typeof factors)[]).map((k) => (
              <div key={k} className="rounded-card border border-border p-6 md:p-7">
                <span className="flex size-11 items-center justify-center rounded-control bg-accent text-primary">
                  <Icon icon={factors[k]} />
                </span>
                <h3 className="mt-6 text-[22px] font-medium">{t(`factors.${k}.title`)}</h3>
                <p className="mt-2 text-[15px] leading-[1.55]">{t(`factors.${k}.body`)}</p>
              </div>
            ))}
          </div>
          <div data-reveal="right" className="paper-slip-shadow lg:col-span-6">
          <div className="paper-slip px-6 pt-10 pb-12 md:px-10 md:pt-12 md:pb-14">
            <div className="border-b-2 border-dashed border-border pb-5 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{t("example.title")}</p>
              <h3 className="mt-2 text-[20px] font-medium md:text-[22px]">{t("example.subtitle")}</h3>
            </div>
            <dl className="mt-2 text-[15px]">
              {rows.map((r) =>
                r === "offer" ? (
                  <div key={r} className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 border-t-4 border-double border-heading pt-5 font-sans">
                    <dt className="font-heading text-[20px] font-semibold text-heading md:text-[22px]">{t(`example.rows.${r}.label`)}</dt>
                    <dd className="-rotate-2 font-hand text-[48px] font-bold leading-none text-primary md:text-[60px]">{t(`example.rows.${r}.value`)}</dd>
                  </div>
                ) : (
                  <div key={r} className={cn("flex items-baseline justify-between gap-6 border-b border-dashed border-border py-3.5", r === "reference" && "font-medium text-heading")}>
                    <dt>{t(`example.rows.${r}.label`)}</dt>
                    <dd className={cn("shrink-0 font-hand text-[22px] leading-none font-medium", r !== "reference" && "text-heading")}>{t(`example.rows.${r}.value`)}</dd>
                  </div>
                ),
              )}
            </dl>
            <p className="mt-8 border-t-2 border-dashed border-border pt-5 text-[15px]">{t("example.costs")}</p>
            <p className="mt-3 text-sm font-medium text-muted-foreground">{t("example.note")}</p>
          </div>
          </div>
          <blockquote data-reveal="up" className="rounded-card bg-accent px-6 py-7 font-heading text-[20px] font-medium leading-[1.35] tracking-[-0.01em] text-heading md:px-10 md:py-9 md:text-[26px] lg:col-span-12">
            {t("promise")}
          </blockquote>
        </div>
      </Container>
    </section>
  );
}
