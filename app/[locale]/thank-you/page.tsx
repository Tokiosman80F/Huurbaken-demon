import { ArrowLeftOutlined } from "@lineiconshq/free-icons";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Link } from "@/i18n/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata.thankYou");
  return { title: t("title"), description: t("description"), robots: { index: false, follow: false } };
}

export default function ThankYouPage() {
  const t = useTranslations("ThankYou");
  const name = useTranslations("ContactPerson")("name");

  return (
    <main id="main" className="py-16 md:py-28">
      <Container className="max-w-[820px]">
        <h1 className="text-[36px] font-semibold leading-[1.08] tracking-[-0.02em] md:text-[56px]">{t("title")}</h1>
        <p className="mt-5 text-[18px] md:text-[20px]">{t("lead")}</p>
        <ol className="mt-10 grid gap-4">
          {(["s1", "s2", "s3"] as const).map((s, i) => (
            <li key={s} className="flex gap-5 rounded-card bg-muted p-6">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-grad font-heading font-semibold">
                {i + 1}
              </span>
              <p className="pt-1.5 text-heading">{t(`steps.${s}`, { name })}</p>
            </li>
          ))}
        </ol>
        <Button asChild variant="secondary" size="lg" className="mt-10">
          <Link href="/">
            <Icon icon={ArrowLeftOutlined} size={20} />
            {t("home")}
          </Link>
        </Button>
      </Container>
    </main>
  );
}
