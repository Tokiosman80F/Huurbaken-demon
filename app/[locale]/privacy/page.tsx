import { useTranslations } from "next-intl";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { pageMetadata } from "@/lib/metadata";

export const generateMetadata = () => pageMetadata("privacy", "/privacy");

const sections = ["controller", "data", "purpose", "processors", "retention", "rights"] as const;

export default function PrivacyPage() {
  const t = useTranslations("Privacy");
  return (
    <main id="main">
      <PageHero title={t("title")} lead={t("updated")} />
      <section className="pb-18 md:pb-30">
        <Container className="grid max-w-[880px] gap-10">
          {sections.map((s) => (
            <div key={s}>
              <h2 className="text-[22px] font-semibold md:text-[26px]">{t(`sections.${s}.title`)}</h2>
              <p className="mt-3 whitespace-pre-line">{t(`sections.${s}.body`)}</p>
            </div>
          ))}
        </Container>
      </section>
    </main>
  );
}
