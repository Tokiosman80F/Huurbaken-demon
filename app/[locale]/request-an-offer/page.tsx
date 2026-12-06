import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";
import { Suspense } from "react";
import { OfferForm } from "@/components/form/offer-form";
import { Container } from "@/components/ui/container";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata.requestOffer");
  return { title: t("title"), description: t("description") };
}

// The hero mini-form sends ?type=…&postcode=…; reading them is request-time, hence the Suspense.
async function PrefilledForm({ searchParams }: { searchParams: PageProps<"/[locale]/request-an-offer">["searchParams"] }) {
  const { type, postcode, units, annual_rent } = await searchParams;
  const str = (v: unknown) => (typeof v === "string" ? v : "");
  return <OfferForm prefill={{ property_type: str(type), postcode: str(postcode), units: str(units), annual_rent: str(annual_rent) }} />;
}

function Aside() {
  const t = useTranslations("OfferForm.aside");
  const cp = useTranslations("ContactPerson");
  const phone = cp("phone");
  return (
    <aside className="rounded-card bg-muted p-6 md:p-8 lg:sticky lg:top-28">
      <h2 className="text-[22px] font-medium">{t("title")}</h2>
      <p className="mt-3 text-[15px]">
        {t.rich("body", {
          name: cp("name"),
          phoneNumber: phone,
          emailAddress: cp("email"),
          phone: (chunks) => (
            <a href={`tel:${phone.replace(/\s/g, "")}`} className="font-medium whitespace-nowrap text-heading hover:text-primary">
              {chunks}
            </a>
          ),
          email: (chunks) => (
            <a href={`mailto:${cp("email")}`} className="font-medium text-heading hover:text-primary">
              {chunks}
            </a>
          ),
        })}
      </p>
      <p className="mt-6 font-medium text-heading">{cp("name")}</p>
      <p className="text-sm text-muted-foreground">{cp("role")}</p>
    </aside>
  );
}

export default function RequestOfferPage({ searchParams }: PageProps<"/[locale]/request-an-offer">) {
  const t = useTranslations("OfferForm");
  return (
    <main id="main" className="bg-muted/40 py-12 md:py-20">
      <Container>
        <div className="max-w-[720px]">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-[-0.02em] md:text-[56px]">{t("title")}</h1>
          <p className="mt-4 text-[18px] md:text-[20px]">{t("lead")}</p>
        </div>
        <div className="mt-10 grid items-start gap-6 lg:grid-cols-[1fr_340px] lg:gap-10">
          <Suspense fallback={<div className="h-[560px] rounded-card border border-border bg-background" />}>
            <PrefilledForm searchParams={searchParams} />
          </Suspense>
          <Aside />
        </div>
      </Container>
    </main>
  );
}
