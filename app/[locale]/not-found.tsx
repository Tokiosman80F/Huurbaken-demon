import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("NotFound");
  return (
    <main id="main" className="hero-night relative isolate overflow-hidden py-24 md:py-40">
      <div aria-hidden className="hero-lines pointer-events-none absolute inset-x-0 top-0 -z-10 h-[700px]" />
      <Container className="text-center">
        <p className="font-heading text-[96px] font-semibold leading-none tracking-[-0.04em] text-primary md:text-[160px]">404</p>
        <h1 className="mt-6 text-[32px] font-semibold md:text-[48px]">{t("title")}</h1>
        <p className="mt-4 text-[18px]">{t("body")}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="bg-brand-grad hover:brightness-110">
            <Link href="/">{t("home")}</Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href="/request-an-offer">{t("offer")}</Link>
          </Button>
        </div>
      </Container>
    </main>
  );
}
