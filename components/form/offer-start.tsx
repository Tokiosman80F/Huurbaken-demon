import { ArrowRightOutlined, CheckOutlined, ChevronDownOutlined } from "@lineiconshq/free-icons";
import { useLocale, useTranslations } from "next-intl";
import { Icon } from "@/components/ui/icon";
import { getPathname } from "@/i18n/navigation";
import { propertyTypes } from "@/lib/offer-schema";
import { cn } from "@/lib/utils";

// Postcode + type, then on to the full form with both prefilled (?postcode=…&type=…).
// A plain GET form: works without JavaScript.
export function OfferStart({ dark = false, className }: { dark?: boolean; className?: string }) {
  const t = useTranslations("OfferStart");
  const types = useTranslations("PropertyTypes");
  const locale = useLocale();

  return (
    <form
      action={getPathname({ href: "/request-an-offer", locale })}
      className={cn(
        "flex w-full max-w-[620px] flex-col gap-2 rounded-[16px] border border-border bg-background p-2 text-left sm:flex-row sm:items-stretch sm:gap-0",
        className,
      )}
    >
      <label className="flex flex-1 flex-col justify-center rounded-control px-4 py-1.5 focus-within:bg-muted">
        <span className="text-[13px] font-medium text-muted-foreground">{t("postcodeLabel")}</span>
        <input
          name="postcode"
          inputMode="numeric"
          autoComplete="postal-code"
          pattern="[0-9]{5}"
          maxLength={5}
          placeholder={t("postcodePlaceholder")}
          className="h-8 bg-transparent text-[17px] text-heading outline-none placeholder:text-muted-foreground/70"
        />
      </label>
      <span aria-hidden className="mx-4 h-px bg-border sm:mx-0 sm:my-2 sm:h-auto sm:w-px" />
      <label className="relative flex flex-1 flex-col justify-center rounded-control px-4 py-1.5 focus-within:bg-muted">
        <span className="text-[13px] font-medium text-muted-foreground">{t("typeLabel")}</span>
        <select
          name="type"
          defaultValue=""
          className="h-8 appearance-none bg-transparent pr-6 text-[17px] text-heading outline-none invalid:text-muted-foreground"
          required
        >
          <option value="" disabled>
            {t("typePlaceholder")}
          </option>
          {propertyTypes.map((type) => (
            <option key={type} value={type}>
              {types(type)}
            </option>
          ))}
        </select>
        <Icon icon={ChevronDownOutlined} size={16} className="pointer-events-none absolute right-4 bottom-3.5 text-heading" />
      </label>
      <button
        type="submit"
        className={cn(
          "inline-flex h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-control px-6 text-[17px] font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:h-auto",
          dark ? "bg-heading text-background hover:opacity-90" : "bg-brand-grad hover:brightness-110",
        )}
      >
        {t("submit")}
        <Icon icon={ArrowRightOutlined} size={20} />
      </button>
    </form>
  );
}

export function ReassuranceChips() {
  const t = useTranslations("OfferStart");
  return (
    <ul className="mt-4 flex flex-wrap justify-center gap-2">
      {t("reassurance")
        .split(" · ")
        .map((item) => (
          <li
            key={item}
            className="flex items-center gap-2 rounded-full border border-border bg-background/75 px-4 py-2 text-sm font-medium text-heading backdrop-blur-sm"
          >
            <Icon icon={CheckOutlined} size={16} className="text-primary" />
            {item}
          </li>
        ))}
    </ul>
  );
}
