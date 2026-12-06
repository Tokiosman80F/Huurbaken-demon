import { ImageResponse } from "next/og";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Huurbaken";

// Share card per locale: logo, the hero headline, the three promises. Brand colours only.
export default async function OpengraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = hasLocale(routing.locales, raw) ? raw : routing.defaultLocale;
  const hero = await getTranslations({ locale, namespace: "Hero" });
  const start = await getTranslations({ locale, namespace: "OfferStart" });

  // The headline carries a <hl> highlight tag for the page; the image wants plain text.
  const title = (hero.raw("title") as string).replaceAll("<hl>", "").replaceAll("</hl>", "");

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#FFFFFF", color: "#121A17" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="56" height="56" viewBox="0 0 24 24">
            <rect width="24" height="24" rx="5.5" fill="#0A6B50" />
            <g transform="translate(2.6 2.4) scale(0.78)">
              <path d="M2.75 14 12 7.25 21.25 14M12 7.5V4.25M5.5 12 5.5 22H18.5V12" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
              <path d="M12 0 14 2 12 4 10 2Z" fill="#FFFFFF" />
            </g>
          </svg>
          <span style={{ fontSize: 40, fontWeight: 700, color: "#0A6B50", letterSpacing: -1 }}>huurbaken</span>
        </div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, maxWidth: 1000 }}>{title}</div>
        <div style={{ display: "flex", gap: 14 }}>
          {start("reassurance")
            .split(" · ")
            .map((item) => (
              <span key={item} style={{ display: "flex", fontSize: 26, padding: "12px 22px", borderRadius: 999, background: "#E8F3EE", color: "#0A6B50" }}>
                {item}
              </span>
            ))}
        </div>
      </div>
    ),
    size,
  );
}
