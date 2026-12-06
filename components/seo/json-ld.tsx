import { useTranslations } from "next-intl";
import { siteUrl } from "@/lib/site";

// `<` escaped so copy can never close the script tag.
function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }} />;
}

export function OrganizationJsonLd() {
  const c = useTranslations("Footer.contact");
  const [postalCode, ...rest] = c("city").split(",")[0].split(" ");
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Huurbaken",
        url: siteUrl,
        logo: `${siteUrl}/icon.svg`,
        email: c("email"),
        telephone: c("phone").replace(/\s/g, ""),
        address: { "@type": "PostalAddress", streetAddress: c("street"), postalCode, addressLocality: rest.join(" "), addressCountry: "DE" },
        areaServed: ["Nordrhein-Westfalen", "Niedersachsen", "Rheinland-Pfalz"],
      }}
    />
  );
}

export function FaqJsonLd({ keys }: { keys: readonly string[] }) {
  const t = useTranslations("Faq.items");
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: keys.map((k) => ({
          "@type": "Question",
          name: t(`${k}.q` as "cost.q"),
          acceptedAnswer: { "@type": "Answer", text: t(`${k}.a` as "cost.a") },
        })),
      }}
    />
  );
}
