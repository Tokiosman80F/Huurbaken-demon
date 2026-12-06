import { useTranslations } from "next-intl";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { pageMetadata } from "@/lib/metadata";

export const generateMetadata = () => pageMetadata("impressum", "/impressum");

export default function ImpressumPage() {
  const t = useTranslations("Impressum");
  return (
    <main id="main">
      <PageHero title={t("title")} lead={t("intro")} />
      <section className="pb-18 md:pb-30">
        <Container className="max-w-[880px]">
          <address className="grid gap-2 rounded-card bg-muted p-6 not-italic md:p-10">
            <p className="font-heading text-[22px] font-semibold text-heading">{t("company")}</p>
            <p>{t("address")}</p>
            <p>{t("representedBy")}</p>
            <p>{t("register")}</p>
            <p>{t("vat")}</p>
            <p>{t("contact")}</p>
            <p className="mt-4">{t("responsible")}</p>
          </address>
          <p className="mt-6 text-sm font-medium text-muted-foreground">{t("fictional")}</p>
        </Container>
      </section>
    </main>
  );
}
