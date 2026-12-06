"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

// NL / EN. The other language links to the same page under its translated slug.
export function LanguageSwitch({ className }: { className?: string }) {
  const t = useTranslations("LanguageSwitch");
  const current = useLocale();
  const pathname = usePathname();

  return (
    <nav aria-label={t("label")} className={cn("flex items-center", className)}>
      {routing.locales.map((locale, i) => (
        <span key={locale} className="flex items-center">
          {i > 0 && <span aria-hidden className="px-1 text-border">/</span>}
          {locale === current ? (
            <span
              aria-current="true"
              title={t(locale)}
              className="flex h-11 items-center px-1.5 text-[15px] font-semibold uppercase text-heading"
            >
              {locale}
            </span>
          ) : (
            <Link
              href={pathname}
              locale={locale}
              lang={locale}
              hrefLang={locale}
              aria-label={t("switchTo", { language: t(locale) })}
              className="flex h-11 items-center rounded-sm px-1.5 text-[15px] font-medium uppercase text-muted-foreground outline-none transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
            >
              {locale}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
