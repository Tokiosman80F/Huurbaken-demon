import { Envelope1Outlined, FilePencilOutlined, Home2Outlined, Shield2CheckOutlined, Wallet1Outlined } from "@lineiconshq/free-icons";
import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

const icons = [FilePencilOutlined, Wallet1Outlined, Envelope1Outlined, Home2Outlined];
const PHRASE = "Kauf bricht nicht Miete";

// Bento: big green § 566 tile, four point tiles, the § 577 exception as a strip.
export function Tenants() {
  const t = useTranslations("Tenants");
  const [before, after] = t("lead").split(PHRASE);

  return (
    <section className="py-18 md:py-30">
      <Container className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
        <div data-reveal="left" className="relative isolate flex flex-col overflow-hidden rounded-card bg-brand-grad p-7 md:col-span-2 md:p-10 lg:col-span-6 lg:row-span-2">
          <span aria-hidden className="pointer-events-none absolute -right-4 -bottom-8 -z-10 font-heading text-[140px] font-semibold leading-none tracking-[-0.04em] text-white/[0.07] md:-bottom-10 md:text-[220px]">
            § 566
          </span>
          <p className="mb-4 text-sm font-semibold tracking-[0.02em] text-white/75">{t("eyebrow")}</p>
          <h2 className="text-[30px] font-semibold leading-[1.08] tracking-[-0.02em] text-white md:text-[44px]">{t("title")}</h2>
          <p className="mt-6 max-w-[480px] text-[18px] leading-[1.55] text-white/85 md:text-[19px]">
            {after === undefined ? (
              t("lead")
            ) : (
              <>
                {before}
                <span lang="de" className="font-medium text-white">{PHRASE}</span>
                {after}
              </>
            )}
          </p>
          <p className="mt-auto pt-10 text-sm font-medium text-white/70">{t("dutchNote")}</p>
        </div>
        {(["p1", "p2", "p3", "p4"] as const).map((p, i) => (
          <div key={p} data-reveal="right" data-reveal-delay={i * 0.08} className={cn("rounded-card p-6 md:p-7 lg:col-span-3", i === 0 || i === 3 ? "bg-accent" : "bg-muted")}>
            <span className="flex size-11 items-center justify-center rounded-control bg-background text-primary">
              <Icon icon={icons[i]} />
            </span>
            <h3 className="mt-6 text-[20px] font-medium leading-snug md:mt-8">{t(`points.${p}.title`)}</h3>
            <p className="mt-2 text-[15px] leading-[1.55]">{t(`points.${p}.body`)}</p>
          </div>
        ))}
        <div data-reveal="up" className="flex items-start gap-4 rounded-card border border-border p-6 md:col-span-2 md:gap-5 md:p-7 lg:col-span-12">
          <Icon icon={Shield2CheckOutlined} size={28} className="shrink-0 text-primary" />
          <p className="max-w-[900px] text-heading">{t("exception")}</p>
        </div>
      </Container>
    </section>
  );
}
