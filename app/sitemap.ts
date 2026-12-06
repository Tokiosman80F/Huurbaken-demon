import type { MetadataRoute } from "next";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { siteUrl } from "@/lib/site";

// Every indexable page in both locales, each with its hreflang twins. Thank-you is noindex.
const pages = ["/", "/how-it-works", "/what-we-buy", "/about-us", "/faq", "/request-an-offer", "/privacy", "/impressum"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (href: (typeof pages)[number], locale: (typeof routing.locales)[number]) => siteUrl + getPathname({ href, locale });
  return pages.flatMap((href) =>
    routing.locales.map((locale) => ({
      url: url(href, locale),
      changeFrequency: "monthly" as const,
      priority: href === "/" ? 1 : href === "/request-an-offer" ? 0.9 : 0.7,
      alternates: { languages: Object.fromEntries(routing.locales.map((l) => [l, url(href, l)])) },
    })),
  );
}
