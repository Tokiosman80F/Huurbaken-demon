"use client";

import { ArrowRightOutlined, CheckOutlined } from "@lineiconshq/free-icons";
import { useLocale, useTranslations } from "next-intl";
import { useId } from "react";
import { Icon } from "@/components/ui/icon";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getPathname } from "@/i18n/navigation";
import { propertyTypes } from "@/lib/offer-schema";
import { cn } from "@/lib/utils";

// Postcode + type, then on to the full form with both prefilled (?postcode=…&type=…).
// One bar: two fields and the button on a fixed grid, so the button always sits centred in it.
export function OfferStart({ dark = false, shine = false, className }: { dark?: boolean; shine?: boolean; className?: string }) {
  const t = useTranslations("OfferStart");
  const types = useTranslations("PropertyTypes");
  const locale = useLocale();
  const id = useId();

  return (
    // Container query: stacks wherever the bar is narrow (e.g. the closing CTA column), not just on phones.
    <div className={cn("@container w-full max-w-[640px]", className)}>
      <form
        action={getPathname({ href: "/request-an-offer", locale })}
        className={cn("grid gap-1 rounded-[18px] border border-border bg-background p-2 text-left @lg:grid-cols-[1fr_1px_1fr_auto] @lg:items-center @lg:gap-0", shine && "shine-border")}
      >
        <label htmlFor={`${id}-postcode`} className="flex min-h-14 cursor-text flex-col justify-center rounded-control px-4 py-1.5 focus-within:bg-muted">
          <span className="text-[13px] font-medium text-muted-foreground">{t("postcodeLabel")}</span>
          <input
            id={`${id}-postcode`}
            name="postcode"
            inputMode="numeric"
            autoComplete="postal-code"
            pattern="[0-9]{5}"
            maxLength={5}
            placeholder={t("postcodePlaceholder")}
            className="h-7 w-full bg-transparent text-[17px] text-heading outline-none placeholder:text-muted-foreground/70"
          />
        </label>
        <span aria-hidden className="mx-4 h-px bg-border @lg:mx-0 @lg:h-9 @lg:w-px" />
        <div className="flex min-h-14 flex-col justify-center rounded-control px-4 py-1.5 focus-within:bg-muted">
          <span id={`${id}-type-label`} className="text-[13px] font-medium text-muted-foreground">
            {t("typeLabel")}
          </span>
          <Select name="type" required>
            <SelectTrigger aria-labelledby={`${id}-type-label`} className="h-7">
              <SelectValue placeholder={t("typePlaceholder")} />
            </SelectTrigger>
            <SelectContent>
              {propertyTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {types(type)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <button
          type="submit"
          className={cn(
            "mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-[12px] px-6 text-[17px] font-medium whitespace-nowrap outline-none transition focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 @lg:mt-0 @lg:ml-1",
            dark ? "bg-heading text-background hover:opacity-90" : "bg-brand-grad hover:brightness-110",
          )}
        >
          {t("submit")}
          <Icon icon={ArrowRightOutlined} size={20} />
        </button>
      </form>
    </div>
  );
}

// Reassurance chips: no border, a soft white glow from inside.
// `dark`: white glass on the green CTA panel.
export function ReassuranceChips({ className, dark }: { className?: string; dark?: boolean }) {
  const t = useTranslations("OfferStart");
  return (
    <ul className={cn("mt-5 flex flex-wrap justify-center gap-2", className)}>
      {t("reassurance")
        .split(" · ")
        .map((item) => (
          <li key={item} className={cn("flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium", dark ? "chip-glow-brand text-white" : "chip-glow text-heading")}>
            <Icon icon={CheckOutlined} size={16} className={dark ? "text-white" : "text-primary"} />
            {item}
          </li>
        ))}
    </ul>
  );
}
