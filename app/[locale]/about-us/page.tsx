import { FilePencilOutlined, HandShakeOutlined, Home2Outlined, MapMarker1Outlined, Wallet1Outlined } from "@lineiconshq/free-icons";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ClosingCta } from "@/components/sections/closing-cta";
import { PageHero, SectionHeading } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { pageMetadata } from "@/lib/metadata";

export const generateMetadata = () => pageMetadata("about", "/about-us");

const principleIcons = { writing: FilePencilOutlined, oneVisit: Home2Outlined, costs: Wallet1Outlined, noPressure: HandShakeOutlined };
const initials = (name: string) => name.split(" ").filter((w) => /^[A-Z]/.test(w)).map((w) => w[0]).join("");

export default function AboutPage() {
  const t = useTranslations("AboutPage");
  return (
    <main id="main">
      <PageHero title={t("title")} lead={t("lead")} />
      <section className="pb-18 md:pb-30">
        <Container className="grid gap-4 lg:grid-cols-12">
          <div className="relative min-h-[320px] overflow-hidden rounded-card lg:col-span-5">
            <Image src="/images/hero-building.webp" alt="" fill sizes="(min-width: 1024px) 500px, 100vw" className="object-cover" />
          </div>
          <div className="rounded-card border border-border p-6 md:p-10 lg:col-span-7">
            <h2 className="text-[28px] font-semibold md:text-[36px]">{t("story.title")}</h2>
            <p className="mt-5 text-[18px] text-heading">{t("story.p1")}</p>
            <p className="mt-4">{t("story.p2")}</p>
          </div>
          <div className="rounded-card bg-brand-grad p-6 md:p-10 lg:col-span-12">
            <h2 className="text-[26px] font-semibold text-white md:text-[32px]">{t("dutch.title")}</h2>
            <p className="mt-4 max-w-[820px] text-[18px] text-white/85">{t("dutch.body")}</p>
          </div>
        </Container>
      </section>
      <section className="bg-muted py-18 md:py-30">
        <Container>
          <SectionHeading title={t("principles.title")} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {(Object.keys(principleIcons) as (keyof typeof principleIcons)[]).map((k, i) => (
              <div key={k} className={i % 2 ? "rounded-card bg-accent p-6 md:p-7" : "rounded-card bg-background p-6 md:p-7"}>
                <span className="flex size-11 items-center justify-center rounded-control bg-muted text-primary">
                  <Icon icon={principleIcons[k]} />
                </span>
                <h3 className="mt-6 text-[20px] font-medium">{t(`principles.items.${k}.title`)}</h3>
                <p className="mt-2 text-[15px]">{t(`principles.items.${k}.body`)}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <section className="py-18 md:py-30">
        <Container>
          <SectionHeading title={t("team.title")} />
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {(["lena", "sanne", "jonas"] as const).map((k) => {
              const name = t(`team.members.${k}.name`);
              return (
                <li key={k} className="rounded-card border border-border p-6 md:p-8">
                  <span aria-hidden className="flex size-16 items-center justify-center rounded-full bg-brand-grad font-heading text-[22px] font-semibold">
                    {initials(name)}
                  </span>
                  <p className="mt-6 font-heading text-[22px] font-medium text-heading">{name}</p>
                  <p className="text-sm font-medium text-primary">{t(`team.members.${k}.role`)}</p>
                  <p className="mt-4 text-[15px]">{t(`team.members.${k}.body`)}</p>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-sm font-medium text-muted-foreground">{t("team.note")}</p>
          <div className="mt-12 flex items-start gap-4 rounded-card bg-muted p-6 md:p-8">
            <Icon icon={MapMarker1Outlined} size={28} className="shrink-0 text-primary" />
            <div>
              <h2 className="text-[22px] font-medium">{t("office.title")}</h2>
              <p className="mt-2">{t("office.body")}</p>
            </div>
          </div>
        </Container>
      </section>
      <ClosingCta />
    </main>
  );
}
