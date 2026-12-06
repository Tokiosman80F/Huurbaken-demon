"use client";

import { ArrowRightOutlined, MinusOutlined, PlusOutlined } from "@lineiconshq/free-icons";
import { Accordion as AccordionPrimitive } from "radix-ui";
import { useTranslations } from "next-intl";
import { Icon } from "@/components/ui/icon";

// Each question is its own card; the open one shows its answer inside.
export function FaqList({ keys }: { keys: string[] }) {
  const t = useTranslations("Faq");
  return (
    <AccordionPrimitive.Root type="single" collapsible className="grid gap-2.5">
      {keys.map((k) => (
        <AccordionPrimitive.Item key={k} value={k} className="rounded-[18px] border border-b-2 border-border bg-background">
          <AccordionPrimitive.Header className="flex">
            <AccordionPrimitive.Trigger className="group flex min-h-[76px] flex-1 items-center justify-between gap-6 rounded-[18px] px-5 py-4 text-left font-heading text-[18px] font-medium text-heading outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring md:min-h-[84px] md:px-7 md:text-[20px]">
              {t(`items.${k}.q` as "items.cost.q")}
              <Icon icon={PlusOutlined} className="shrink-0 text-primary group-data-[state=open]:hidden" />
              <Icon icon={MinusOutlined} className="hidden shrink-0 text-primary group-data-[state=open]:block" />
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <p className="max-w-[640px] px-5 pb-6 md:px-7">{t(`items.${k}.a` as "items.cost.a")}</p>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}

export function AskCard({ email }: { email: string }) {
  const t = useTranslations("Faq.ask");
  return (
    <a
      href={`mailto:${email}?subject=${encodeURIComponent(t("emailSubject"))}`}
      className="mt-2.5 flex min-h-[76px] items-center justify-between gap-6 rounded-[18px] border border-dashed border-border px-5 text-[18px] font-medium text-muted-foreground outline-none transition-colors hover:border-primary hover:text-heading focus-visible:ring-2 focus-visible:ring-ring md:min-h-[84px] md:px-7 md:text-[20px]"
    >
      {t("title")}
      <Icon icon={ArrowRightOutlined} className="shrink-0 text-primary" />
    </a>
  );
}
