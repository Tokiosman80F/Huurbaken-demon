import Image from "next/image";
import { useTranslations } from "next-intl";
import type { CSSProperties, ReactNode } from "react";
import { Logo } from "@/components/layout/logo";
import { DarkButtonLink } from "@/components/ui/dark-button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

// Each phase is a block sized by its duration (--wk per week): solid = shortest estimate,
// striped tail = how much longer it can take. An estimate, and labelled as one.
const weeks = {
  huurbaken: { estimate: [0.4, 0.4], visit: [1, 2], draft: [2, 2], payment: [3, 6] },
  agent: { prepare: [2, 4], market: [9, 26], finance: [3, 6], payment: [4, 8] },
} as const;

// Fluent Emoji stickers (MIT, credited in docs/photo-credits.md).
function Sticker({ name, className, tilt }: { name: string; className: string; tilt: number }) {
  return (
    <span
      aria-hidden
      className={cn("absolute grid size-10 place-items-center rounded-[10px] border border-b-2 border-border bg-background", className)}
      style={{ rotate: `${tilt}deg` }}
    >
      <Image src={`/stickers/${name}.svg`} alt="" width={28} height={28} unoptimized />
    </span>
  );
}

function Phase({ text, range: [min, max], ours, children }: { text: string; range: readonly [number, number]; ours: boolean; children?: ReactNode }) {
  const [label, duration] = text.split(": ");
  return (
    <div className={cn("relative rounded-[12px]", ours ? "bg-accent" : "bg-border/70")}>
      <div
        className="flex flex-col items-start gap-1 px-3 py-3 sm:flex-row sm:justify-between sm:gap-3 sm:px-4 sm:py-3.5"
        style={{ minHeight: `max(60px, calc(var(--wk) * ${min}))` }}
      >
        <span className={cn("text-[14px] font-medium leading-snug sm:text-[15px]", ours ? "text-primary" : "text-foreground")}>{label}</span>
        <span className={cn("shrink-0 text-[12px] sm:pt-0.5 sm:text-[13px]", ours ? "text-primary" : "text-muted-foreground")}>{duration}</span>
      </div>
      {max > min && (
        <div
          className={cn(
            "rounded-b-[12px]",
            ours
              ? "bg-[repeating-linear-gradient(135deg,transparent_0_7px,color-mix(in_srgb,var(--primary)_16%,transparent)_7px_8px)]"
              : "bg-[repeating-linear-gradient(135deg,transparent_0_7px,color-mix(in_srgb,var(--muted-foreground)_20%,transparent)_7px_8px)]",
          )}
          style={{ height: `calc(var(--wk) * ${max - min})` }}
        />
      )}
      {children}
    </div>
  );
}

function Paid({ total, children }: { total: string; children: ReactNode }) {
  const t = useTranslations("Timeline");
  return (
    <div className="relative rounded-[12px] border border-b-2 border-border bg-background px-3 py-3 sm:px-4 sm:py-3.5">
      <p className="pr-12 text-[15px] font-medium text-heading sm:text-base">{t("paid")}</p>
      <p className="text-[13px] text-muted-foreground">{total}</p>
      {children}
    </div>
  );
}

export function TimeToSale() {
  const t = useTranslations("Timeline");
  const offer = useTranslations("OfferStart")("submit");
  const side = (key: "huurbaken" | "agent") => {
    const ours = key === "huurbaken";
    const phases = Object.keys(weeks[key]) as string[];
    return (
      <div className={cn("border-l border-border px-1.5 sm:px-3", !ours && "border-r")}>
        <div className="flex min-h-14 flex-wrap items-center gap-2 px-1 py-2">
          {ours ? (
            <>
              <Logo title={t("huurbaken.label")} className="h-5 w-auto text-primary sm:h-6" />
              <span className="rounded-full bg-highlight px-2.5 py-1 text-[12px] font-semibold text-highlight-foreground lg:ml-auto">
                {t("huurbaken.total")}
              </span>
            </>
          ) : (
            <span className="font-heading text-[16px] font-medium text-muted-foreground sm:text-[20px]">{t("agent.label")}</span>
          )}
        </div>
        <div className="grid gap-2">
          {phases.map((p) => (
            <Phase key={p} text={t(`${key}.phases.${p}` as "huurbaken.phases.estimate")} range={(weeks[key] as Record<string, readonly [number, number]>)[p]} ours={ours}>
              {ours && p === "estimate" && <Sticker name="offer-page" tilt={6} className="-top-3 right-3 sm:right-auto sm:left-32" />}
            </Phase>
          ))}
          {ours ? (
            <Paid total={t("huurbaken.total")}>
              <Sticker name="key" tilt={-8} className="-top-5 right-12 hidden sm:grid sm:right-14" />
              <Sticker name="euro-banknote" tilt={7} className="-top-4 right-2 sm:right-3" />
            </Paid>
          ) : (
            <Paid total={t("agent.total")}>
              <Sticker name="money-bag" tilt={-6} className="-top-4 right-2 sm:right-3" />
            </Paid>
          )}
        </div>
        {ours && (
          <div className="mt-6 flex items-center gap-3 px-1 text-[13px] text-muted-foreground">
            <span className="h-px flex-1 bg-border" />
            <span className="max-w-[200px] text-center">{t("huurbaken.after")}</span>
            <span className="h-px flex-1 bg-border" />
          </div>
        )}
      </div>
    );
  };

  return (
    <section className="overflow-hidden bg-muted py-18 md:py-30" style={{ "--wk": "8px" } as CSSProperties}>
      <Container className="md:[--wk:12px]">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div data-reveal="left" className="relative lg:col-span-5 lg:pt-24">
            <p className="font-heading text-[18px] font-medium text-muted-foreground md:text-[20px]">{t("eyebrow")}</p>
            <h2 className="mt-2 text-[34px] font-semibold leading-[1.02] tracking-[-0.025em] md:text-[56px]">{t("title")}</h2>
            <p className="mt-5 max-w-[420px]">{t("intro")}</p>
            <DarkButtonLink href="/request-an-offer" className="mt-8">
              {offer}
            </DarkButtonLink>
            <figure className="absolute top-[480px] left-[90px] hidden w-[280px] -rotate-[4deg] rounded-[6px] border border-border bg-background p-3 pb-4 lg:block">
              <Image src="/images/buy-apartment.webp" alt="" width={560} height={420} sizes="260px" className="aspect-[4/3] w-full rounded-[3px] object-cover" />
              <figcaption className="mt-3 px-1 text-[14px] leading-snug text-heading">{t("photoCaption")}</figcaption>
            </figure>
          </div>
          <div data-reveal="right" className="grid grid-cols-2 lg:col-span-7">
            {side("huurbaken")}
            {side("agent")}
          </div>
        </div>
        <p className="mt-10 max-w-[760px] text-sm font-medium text-muted-foreground">{t("note")}</p>
      </Container>
    </section>
  );
}
