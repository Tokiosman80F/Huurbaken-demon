import {
  CalendarDaysOutlined,
  CheckOutlined,
  EuroOutlined,
  FilePencilOutlined,
  Home2Outlined,
  MapMarker1Outlined,
  StampOutlined,
} from "@lineiconshq/free-icons";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";

const stepIcons = [FilePencilOutlined, EuroOutlined, Home2Outlined, StampOutlined];
const card = "glass rounded-[18px]";

// Photo with glass cards that change per step; on the right the steps open one at a time
// (CSS loop in globals.css, all open under reduced motion).
export function HowItWorks() {
  const t = useTranslations("Steps");
  const v = (k: string) => t(`visual.${k}` as "visual.s1.place");

  const visuals = [
    <div key="s1">
      <div className={`${card} flex items-center gap-3 px-5 py-4 text-heading`}>
        <Icon icon={MapMarker1Outlined} size={20} className="text-primary" />
        {v("s1.place")}
      </div>
      <ul className={`${card} mt-3 grid gap-3 px-5 py-5 text-[15px] text-heading`}>
        {(["type", "built", "rent"] as const).map((k) => (
          <li key={k} className="flex items-center gap-3">
            <span className="flex size-[18px] items-center justify-center rounded-[5px] bg-primary text-primary-foreground">
              <Icon icon={CheckOutlined} size={12} />
            </span>
            {v(`s1.items.${k}`)}
          </li>
        ))}
      </ul>
    </div>,
    <div key="s2" className={`${card} px-6 py-6`}>
      <p className="text-sm font-semibold text-primary">{v("s2.label")}</p>
      <p className="mt-1 font-heading text-[40px] font-semibold leading-none tracking-[-0.02em] text-heading md:text-[48px]">{v("s2.value")}</p>
      <p className="mt-3 text-[15px]">{v("s2.note")}</p>
    </div>,
    <div key="s3" className={`${card} flex items-center gap-4 px-5 py-5`}>
      <span className="flex size-12 items-center justify-center rounded-control bg-accent text-primary">
        <Icon icon={CalendarDaysOutlined} />
      </span>
      <div>
        <p className="font-medium text-heading">{v("s3.title")}</p>
        <p className="text-[15px]">{v("s3.date")}</p>
        <p className="text-[15px] text-muted-foreground">{v("s3.person")}</p>
      </div>
    </div>,
    <div key="s4" className={`${card} px-6 py-6`}>
      <div className="flex items-center gap-3">
        <Icon icon={StampOutlined} className="text-primary" />
        <p className="font-medium text-heading">{v("s4.title")}</p>
      </div>
      <p className="mt-2 font-heading text-[22px] font-medium text-heading">{v("s4.date")}</p>
      <p className="mt-3 flex items-center gap-2 text-[15px]">
        <Icon icon={CheckOutlined} size={16} className="text-primary" />
        {v("s4.draft")}
      </p>
    </div>,
  ];

  return (
    <section className="py-18 md:py-30">
      <Container className="grid items-start gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="relative h-[460px] overflow-hidden rounded-[28px] border border-border md:h-[600px] lg:col-span-6">
          <Image src="/images/buy-building.webp" alt="" fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
          <div className="absolute inset-x-4 bottom-4 sm:inset-x-8 sm:bottom-8">
            {visuals.map((node, i) => (
              <div key={i} className="hiw-visual absolute inset-x-0 bottom-0">
                {node}
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-5 lg:col-start-8 lg:pt-12">
          <h2 className="max-w-[440px] text-[30px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[52px]">{t("title")}</h2>
          <ol className="mt-10 grid gap-6">
            {(["s1", "s2", "s3", "s4"] as const).map((k, i) => (
              <li key={k} className="hiw-step grid grid-cols-[36px_1fr] gap-x-4">
                <span className="flex size-9 items-center justify-center rounded-[10px] bg-border/70 text-heading">
                  <Icon icon={stepIcons[i]} size={18} />
                </span>
                <div className="relative border-b border-border pt-1 pb-6">
                  <h3 className="text-[20px] font-medium leading-snug">{t(`items.${k}.title`)}</h3>
                  <div className="hiw-desc grid">
                    <div className="min-h-0 overflow-hidden">
                      <p className="pt-2 text-base leading-[1.5] text-muted-foreground">{t(`items.${k}.body`)}</p>
                    </div>
                  </div>
                  <span aria-hidden className="hiw-progress absolute -bottom-px left-0 h-[2px] w-full bg-primary" />
                </div>
              </li>
            ))}
          </ol>
          <ArrowLink href="/how-it-works" className="mt-8">
            {t("more")}
          </ArrowLink>
        </div>
      </Container>
    </section>
  );
}
