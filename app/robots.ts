import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/nl/bedankt", "/en/thank-you"] },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
