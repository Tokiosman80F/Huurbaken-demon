import { useTranslations } from "next-intl";
import type { ComponentProps } from "react";
import { Container } from "@/components/ui/container";
import { Link } from "@/i18n/navigation";
import { LanguageSwitch } from "./language-switch";
import { Logo } from "./logo";

type Href = ComponentProps<typeof Link>["href"];

function FooterColumn({ title, links }: { title: string; links: [Href, string][] }) {
  return (
    <div>
      <p className="mb-5 font-heading text-[15px] font-semibold text-heading">{title}</p>
      <ul className="grid gap-3 text-[15px]">
        {links.map(([href, label]) => (
          <li key={label}>
            <Link href={href} className="rounded-sm outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  const t = useTranslations("Footer");
  const phone = t("contact.phone");
  const email = t("contact.email");

  return (
    <footer className="border-t border-border bg-muted pt-16 pb-10 md:pt-20">
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.4fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo title="Huurbaken" className="h-6 w-auto text-primary" />
            <p className="mt-5 max-w-[280px] text-[15px]">{t("tagline")}</p>
            <LanguageSwitch className="mt-4 -ml-1.5" />
          </div>
          <FooterColumn
            title={t("columns.company")}
            links={[
              ["/how-it-works", t("links.howItWorks")],
              ["/what-we-buy", t("links.whatWeBuy")],
              ["/about-us", t("links.about")],
            ]}
          />
          <FooterColumn
            title={t("columns.help")}
            links={[
              ["/faq", t("links.faq")],
              ["/request-an-offer", t("links.requestOffer")],
            ]}
          />
          <FooterColumn
            title={t("columns.legal")}
            links={[
              ["/impressum", t("links.impressum")],
              ["/privacy", t("links.privacy")],
            ]}
          />
          <div>
            <p className="mb-5 font-heading text-[15px] font-semibold text-heading">{t("contact.title")}</p>
            <address className="grid gap-1 text-[15px] not-italic">
              <span>{t("contact.street")}</span>
              <span>{t("contact.city")}</span>
              <a href={`tel:${phone.replace(/\s/g, "")}`} className="mt-3 font-medium text-heading tabular-nums hover:text-primary">
                {phone}
              </a>
              <a href={`mailto:${email}`} className="font-medium text-heading hover:text-primary">
                {email}
              </a>
              <span className="mt-3 text-sm text-muted-foreground">
                {t("contact.hours")}
                <br />
                {t("contact.languages")}
              </span>
            </address>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:gap-10">
          <p>{t("copyright", { year: 2026 })}</p>
          <p className="max-w-[640px] md:text-right">{t("fictional")}</p>
        </div>
      </Container>
    </footer>
  );
}
