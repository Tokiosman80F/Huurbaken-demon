import { Envelope1Outlined, Telephone1Outlined } from "@lineiconshq/free-icons";
import { useTranslations } from "next-intl";
import { OfferStart } from "@/components/form/offer-start";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";

export function ContactCard() {
  const cp = useTranslations("ContactPerson");
  const phone = cp("phone");
  return (
    <div className="rounded-card bg-background p-6 md:p-8">
      <div className="flex items-center gap-4">
        <span aria-hidden className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary font-heading text-[20px] font-semibold text-primary-foreground">
          SV
        </span>
        <div>
          <p className="font-heading text-[20px] font-medium text-heading">{cp("name")}</p>
          <p className="text-[15px] text-muted-foreground">{cp("role")}</p>
        </div>
      </div>
      <a href={`tel:${phone.replace(/\s/g, "")}`} className="mt-6 flex items-center gap-3 font-medium text-heading tabular-nums hover:text-primary">
        <Icon icon={Telephone1Outlined} size={20} className="text-primary" />
        {phone}
      </a>
      <a href={`mailto:${cp("email")}`} className="mt-2 flex items-center gap-3 font-medium break-all text-heading hover:text-primary">
        <Icon icon={Envelope1Outlined} size={20} className="shrink-0 text-primary" />
        {cp("email")}
      </a>
    </div>
  );
}

// Green gradient panel: the hero form again, with the contact person beside it.
export function ClosingCta() {
  const t = useTranslations("ClosingCta");
  const cp = useTranslations("ContactPerson");
  const reassurance = useTranslations("OfferStart")("reassurance").split(" · ");
  const phone = cp("phone");

  return (
    <section className="pb-18 md:pb-30">
      <Container>
        <div className="grid items-center gap-8 rounded-card bg-brand-grad px-6 py-10 md:px-16 md:py-20 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <h2 className="text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-white md:text-[44px]">{t("title")}</h2>
            <p className="mt-5 text-[18px] text-white/85 md:text-[20px]">{t("body")}</p>
            <OfferStart dark className="mt-8 md:mt-10" />
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-medium text-white/80">
              {reassurance.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <ContactCard />
            <p className="mt-4 px-2 text-[15px] text-white/85">
              {t.rich("contact", {
                name: cp("name"),
                phoneNumber: phone,
                phone: (chunks) => (
                  <a href={`tel:${phone.replace(/\s/g, "")}`} className="font-medium whitespace-nowrap text-white underline-offset-4 hover:underline">
                    {chunks}
                  </a>
                ),
              })}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
