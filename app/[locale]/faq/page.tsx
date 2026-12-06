import { useTranslations } from "next-intl";
import { ClosingCta } from "@/components/sections/closing-cta";
import { AskCard, FaqList } from "@/components/sections/faq-list";
import { FaqJsonLd } from "@/components/seo/json-ld";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { pageMetadata } from "@/lib/metadata";

export const generateMetadata = () => pageMetadata("faq", "/faq");

const groups = {
  process: ["abroad", "documents", "changeMind", "sellPart"],
  price: ["price", "cost", "funds"],
  tenants: ["tenantsLeave", "arrears", "tenantBuys"],
  legal: ["heirs", "tax", "data"],
} as const;

export default function FaqPage() {
  const t = useTranslations("FaqPage");
  const faq = useTranslations("Faq");
  const email = useTranslations("Footer")("contact.email");
  return (
    <main id="main">
      <FaqJsonLd keys={Object.values(groups).flat()} />
      <PageHero title={t("title")} lead={t("lead")} />
      <section className="pb-18 md:pb-30">
        <Container className="grid gap-12 lg:grid-cols-12">
          <nav aria-label={t("title")} className="hidden lg:col-span-3 lg:block">
            <ul className="sticky top-28 grid gap-2 text-[15px] font-medium">
              {(Object.keys(groups) as (keyof typeof groups)[]).map((g) => (
                <li key={g}>
                  <a href={`#${g}`} className="rounded-sm text-muted-foreground hover:text-primary">
                    {faq(`groups.${g}`)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="grid gap-12 lg:col-span-9">
            {(Object.keys(groups) as (keyof typeof groups)[]).map((g) => (
              <div key={g} id={g} className="scroll-mt-28">
                <h2 className="mb-5 text-[24px] font-semibold md:text-[30px]">{faq(`groups.${g}`)}</h2>
                <FaqList keys={[...groups[g]]} />
              </div>
            ))}
            <AskCard email={email} />
          </div>
        </Container>
      </section>
      <ClosingCta />
    </main>
  );
}
