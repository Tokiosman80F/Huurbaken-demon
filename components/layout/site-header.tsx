import { Telephone1Outlined } from "@lineiconshq/free-icons";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Link } from "@/i18n/navigation";
import { HeaderShell, MobileMenu, NavLink } from "./header-client";
import { LanguageSwitch } from "./language-switch";
import { Logo } from "./logo";
import { navItems } from "./nav-items";
import { ThemeToggle } from "./theme-toggle";

function Sep({ show }: { show: string }) {
  return <span aria-hidden className={`${show} h-5 w-px shrink-0 bg-border`} />;
}

export function SiteHeader() {
  const t = useTranslations("Header");
  const phone = useTranslations("Footer")("contact.phone");

  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-50 -translate-y-20 rounded-control bg-primary px-4 py-3 font-medium text-primary-foreground outline-none transition-transform focus-visible:translate-y-0 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        {t("skipToContent")}
      </a>
      <HeaderShell>
        <Container className="flex h-16 items-center gap-6 lg:h-[72px] lg:gap-10">
          <Link
            href="/"
            aria-label={t("homeLabel")}
            className="-m-1 shrink-0 rounded-sm p-1 text-primary outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Logo title="" aria-hidden className="h-[22px] w-auto lg:h-6" />
          </Link>

          <Sep show="hidden lg:block" />

          <nav aria-label={t("navLabel")} className="hidden lg:block">
            <ul className="flex items-center gap-7 text-base font-medium text-heading">
              {navItems.map(({ href, key }) => (
                <li key={href}>
                  <NavLink href={href}>{t(`nav.${key}`)}</NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:gap-4">
            <a
              href={`tel:${phone.replace(/\s/g, "")}`}
              aria-label={`${t("callUs")}: ${phone}`}
              className="hidden items-center gap-2 rounded-sm font-medium text-heading tabular-nums outline-none transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring xl:flex"
            >
              <Icon icon={Telephone1Outlined} size={20} className="text-primary" />
              {phone}
            </a>
            <Sep show="hidden xl:block" />
            <LanguageSwitch className="hidden lg:flex" />
            <Sep show="hidden lg:block" />
            <ThemeToggle />
            <Sep show="hidden sm:block" />
            <Button asChild className="hidden sm:inline-flex">
              <Link href="/request-an-offer">{t("cta")}</Link>
            </Button>
            <MobileMenu phone={phone} />
          </div>
        </Container>
      </HeaderShell>
    </>
  );
}
