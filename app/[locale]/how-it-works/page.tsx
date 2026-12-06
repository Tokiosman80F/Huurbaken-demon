import {
  Comment1TextOutlined,
  EuroOutlined,
  FilePencilOutlined,
  Layers1Outlined,
  Leaf1Outlined,
  Notebook1Outlined,
} from "@lineiconshq/free-icons";
import { useTranslations } from "next-intl";
import { ClosingCta } from "@/components/sections/closing-cta";
import { PageHero, SectionHeading } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { pageMetadata } from "@/lib/metadata";

export const generateMetadata = () => pageMetadata("howItWorks", "/how-it-works");

const docIcons = {
  leases: FilePencilOutlined,
  landRegister: Notebook1Outlined,
  energy: Leaf1Outlined,
  serviceCharges: EuroOutlined,
  division: Layers1Outlined,
  minutes: Comment1TextOutlined,
};

export default function HowItWorksPage() {
  const t = useTranslations("HowItWorksPage");
  return (
    <main id="main">
      <PageHero title={t("title")} lead={t("lead")} />
      <section className="pb-18 md:pb-30">
        <Container>
          <ol className="grid gap-4">
            {(["s1", "s2", "s3", "s4"] as const).map((s, i) => (
              <li key={s} className="grid gap-6 rounded-card border border-border p-6 md:grid-cols-12 md:p-10">
                <div className="md:col-span-4">
                  <span className="flex size-11 items-center justify-center rounded-full bg-brand-grad font-heading text-[18px] font-semibold">{i + 1}</span>
                  <h2 className="mt-5 text-[24px] font-semibold leading-tight md:text-[28px]">{t(`steps.${s}.title`)}</h2>
                  <p className="mt-4 inline-flex rounded-full bg-accent px-3 py-1 text-sm font-medium text-heading">
                    {t("duration")}: {t(`steps.${s}.duration`)}
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 md:col-span-8">
                  <div className="rounded-control bg-muted p-5">
                    <p className="text-sm font-semibold text-muted-foreground">{t("youDo")}</p>
                    <p className="mt-2 text-heading">{t(`steps.${s}.youDo`)}</p>
                  </div>
                  <div className="rounded-control bg-accent p-5">
                    <p className="text-sm font-semibold text-primary">{t("weDo")}</p>
                    <p className="mt-2 text-heading">{t(`steps.${s}.weDo`)}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <section className="bg-muted py-18 md:py-30">
        <Container>
          <SectionHeading title={t("documents.title")} intro={t("documents.intro")} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(Object.keys(docIcons) as (keyof typeof docIcons)[]).map((k, i) => (
              <li key={k} className={`flex items-start gap-4 rounded-card p-6 ${i % 3 === 1 ? "bg-sun" : "bg-background"}`}>
                <span className="flex size-11 shrink-0 items-center justify-center rounded-control bg-accent text-primary">
                  <Icon icon={docIcons[k]} />
                </span>
                <span className="pt-2 text-heading">{t(`documents.items.${k}`)}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <section className="py-18 md:py-30">
        <Container>
          <div className="rounded-card bg-accent p-6 md:p-12">
            <h2 className="text-[28px] font-semibold md:text-[36px]">{t("after.title")}</h2>
            <p className="mt-4 max-w-[760px] text-[18px] text-heading">{t("after.body")}</p>
          </div>
        </Container>
      </section>
      <ClosingCta />
    </main>
  );
}
