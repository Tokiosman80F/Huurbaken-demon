import { Envelope1Outlined, Telephone1Outlined } from "@lineiconshq/free-icons";
import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Link } from "@/i18n/navigation";
import { FaqJsonLd } from "@/components/seo/json-ld";
import { AskCard, FaqList } from "./faq-list";

const homeKeys = ["tenantBuys", "tax", "cost", "sellPart", "changeMind"];

const square = "flex size-12 items-center justify-center rounded-control bg-border/70 text-heading outline-none hover:bg-border focus-visible:ring-2 focus-visible:ring-ring";

export function FaqHome() {
  const t = useTranslations("Faq");
  const lead = useTranslations("FaqPage")("lead");
  const contact = useTranslations("Footer");
  const callUs = useTranslations("Header")("callUs");
  const phone = contact("contact.phone");
  const email = contact("contact.email");

  return (
    <section className="bg-muted py-18 md:py-30">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-6">
        <div data-reveal="left" className="lg:col-span-5 lg:pr-10">
          <h2 className="text-[34px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[52px]">{t("title")}</h2>
          <p className="mt-5 max-w-[420px] text-muted-foreground">{lead}</p>
          <div className="mt-8 flex items-center gap-3">
            <Link href="/faq" className="inline-flex h-12 items-center rounded-control bg-border/70 px-6 font-medium text-heading outline-none hover:bg-border focus-visible:ring-2 focus-visible:ring-ring">
              {t("more")}
            </Link>
            <a href={`tel:${phone.replace(/\s/g, "")}`} aria-label={`${callUs}: ${phone}`} className={square}>
              <Icon icon={Telephone1Outlined} size={20} />
            </a>
            <a href={`mailto:${email}`} aria-label={email} className={square}>
              <Icon icon={Envelope1Outlined} size={20} />
            </a>
          </div>
        </div>
        <div data-reveal="right" className="lg:col-span-7">
          <FaqList keys={homeKeys} />
          <FaqJsonLd keys={homeKeys} />
          <AskCard email={email} />
        </div>
      </Container>
    </section>
  );
}
