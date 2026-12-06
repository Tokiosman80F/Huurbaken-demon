import {
  Briefcase1Outlined,
  Buildings1Outlined,
  Home2Outlined,
  Key1Outlined,
  Layers1Outlined,
  XmarkOutlined,
} from "@lineiconshq/free-icons";
import { useTranslations } from "next-intl";
import { ClosingCta } from "@/components/sections/closing-cta";
import { PageHero, SectionHeading } from "@/components/sections/page-hero";
import { SituationGrid } from "@/components/sections/what-we-buy";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { pageMetadata } from "@/lib/metadata";

export const generateMetadata = () => pageMetadata("whatWeBuy", "/what-we-buy");

const typeIcons = {
  apartment: Key1Outlined,
  house: Home2Outlined,
  apartment_building: Buildings1Outlined,
  mixed_use: Layers1Outlined,
  commercial: Briefcase1Outlined,
};

export default function WhatWeBuyPage() {
  const t = useTranslations("WhatWeBuyPage");
  const names = useTranslations("PropertyTypes");
  return (
    <main id="main">
      <PageHero title={t("title")} lead={t("lead")} />
      <section className="pb-18 md:pb-30">
        <Container>
          <SectionHeading title={t("typesTitle")} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {(Object.keys(typeIcons) as (keyof typeof typeIcons)[]).map((k) => (
              <li key={k} className="rounded-card border border-border p-6">
                <span className="flex size-12 items-center justify-center rounded-control bg-accent text-primary">
                  <Icon icon={typeIcons[k]} />
                </span>
                <h3 className="mt-6 text-[20px] font-medium leading-snug">{names(k)}</h3>
                <p className="mt-2 text-[15px]">{t(`types.${k}`)}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <section className="bg-muted py-18 md:py-30">
        <Container>
          <SectionHeading title={t("situationsTitle")} />
          <SituationGrid />
        </Container>
      </section>
      <section className="py-18 md:py-30">
        <Container>
          <SectionHeading title={t("notTitle")} intro={t("notIntro")} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {(["vacantHouse", "land", "holiday", "abroad"] as const).map((k) => (
              <li key={k} className="flex items-start gap-4 rounded-card bg-muted p-6">
                <Icon icon={XmarkOutlined} className="mt-0.5 shrink-0 text-muted-foreground" />
                <span className="text-heading">{t(`not.${k}`)}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <ClosingCta />
    </main>
  );
}
