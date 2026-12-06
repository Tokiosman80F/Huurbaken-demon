import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

type Href = Parameters<typeof getPathname>[0]["href"];
type PageKey = "home" | "howItWorks" | "whatWeBuy" | "about" | "faq" | "requestOffer" | "thankYou" | "privacy" | "impressum" | "notFound";

// Title, description, canonical and hreflang alternates for one page, in the current locale.
export async function pageMetadata(key: PageKey, href: Href, extra: Metadata = {}): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations(`Metadata.${key}`);
  const languages = Object.fromEntries(routing.locales.map((l) => [l, getPathname({ href, locale: l })]));
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical: getPathname({ href, locale }), languages: { ...languages, "x-default": languages.nl } },
    openGraph: { title: t("title"), description: t("description"), locale: locale === "nl" ? "nl_NL" : "en_GB", siteName: "Huurbaken", type: "website" },
    ...extra,
  };
}
