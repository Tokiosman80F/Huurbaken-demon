import { defineRouting } from "next-intl/routing";

// Folder names stay English; Dutch (default) gets its own slugs.
export const routing = defineRouting({
  locales: ["nl", "en"],
  defaultLocale: "nl",
  localePrefix: "always",
  pathnames: {
    "/": "/",
    "/how-it-works": { nl: "/zo-werkt-het", en: "/how-it-works" },
    "/what-we-buy": { nl: "/wat-wij-kopen", en: "/what-we-buy" },
    "/about-us": { nl: "/over-ons", en: "/about-us" },
    "/faq": { nl: "/veelgestelde-vragen", en: "/faq" },
    "/request-an-offer": { nl: "/bod-aanvragen", en: "/request-an-offer" },
    "/thank-you": { nl: "/bedankt", en: "/thank-you" },
    "/privacy": "/privacy",
    "/impressum": { nl: "/impressum", en: "/legal-notice" },
  },
});
