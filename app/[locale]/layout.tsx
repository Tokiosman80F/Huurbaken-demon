import type { Metadata } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { locale as rootLocale } from "next/root-params";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CursorRing } from "@/components/layout/cursor-ring";
import { themeScript } from "@/components/layout/theme-toggle";
import { MotionProvider } from "@/components/ui/motion";
import { OrganizationJsonLd } from "@/components/seo/json-ld";
import { routing } from "@/i18n/routing";
import { siteUrl } from "@/lib/site";
import { body, hand, heading } from "../fonts";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Huurbaken",
};

// Required with Cache Components: every locale is prerendered.
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children }: LayoutProps<"/[locale]">) {
  const locale = await rootLocale();
  if (!hasLocale(routing.locales, locale)) notFound();

  return (
    <html lang={locale} className={`${heading.variable} ${body.variable} ${hand.variable}`} suppressHydrationWarning>
      <head>
        {/* Theme before first paint: no light flash for dark-mode visitors. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <NextIntlClientProvider>
          <OrganizationJsonLd />
          <CursorRing />
          <MotionProvider>
            <SiteHeader />
            {children}
            <SiteFooter />
          </MotionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
