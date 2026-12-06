"use client";

import { ArrowLeftOutlined, ArrowRightOutlined } from "@lineiconshq/free-icons";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

const quotes = ["q1", "q2", "q3", "q4"] as const;
const photos = { q2: "buy-arrears", q3: "hero-building", q4: "buy-inherited" } as const;

// Row of story cards running off the right edge; arrows scroll it, touch swipes it.
// No faces anywhere: hands, buildings, places (stock licences).
export function OwnerStories() {
  const t = useTranslations("Proof");
  const track = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) video.current?.pause();
    return () => el.removeEventListener("scroll", update);
  }, []);

  const scroll = (dir: number) => track.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  const arrow = "flex size-12 items-center justify-center rounded-control bg-border/70 text-heading outline-none transition-colors hover:bg-border focus-visible:ring-2 focus-visible:ring-ring disabled:bg-border/40 disabled:text-muted-foreground/60";

  return (
    <section className="overflow-hidden bg-muted py-18 md:py-30">
      <Container>
        <div className="flex items-end justify-between gap-6">
          <h2 data-reveal="text" className="max-w-[640px] text-[30px] font-semibold leading-[1.05] tracking-[-0.025em] md:text-[52px]">{t("title")}</h2>
          <div className="hidden gap-2 sm:flex">
            <button type="button" aria-label={t("previous")} disabled={edge.start} onClick={() => scroll(-1)} className={arrow}>
              <Icon icon={ArrowLeftOutlined} size={20} />
            </button>
            <button type="button" aria-label={t("next")} disabled={edge.end} onClick={() => scroll(1)} className={arrow}>
              <Icon icon={ArrowRightOutlined} size={20} />
            </button>
          </div>
        </div>
      </Container>
      <div
        ref={track}
        className="mt-10 flex snap-x snap-mandatory scroll-px-6 gap-5 overflow-x-auto px-6 pb-2 [scrollbar-width:none] md:mt-14 md:gap-7 xl:scroll-px-[calc(50vw-600px)] xl:px-[calc(50vw-600px)]"
      >
        {quotes.map((k) => {
          const wide = k === "q1";
          return (
            <figure key={k} className={cn("flex shrink-0 snap-start flex-col", wide ? "w-[85vw] max-w-[588px]" : "w-[78vw] max-w-[290px]")}>
              {wide ? (
                <div className="relative h-[260px] overflow-hidden rounded-card bg-heading md:h-[330px]">
                  <video
                    ref={video}
                    className="size-full object-cover"
                    src="/videos/owner-notary.mp4"
                    poster="/videos/owner-notary.webp"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-hidden
                  />
                  <p className="absolute bottom-4 left-4 rounded-control bg-[rgb(18_26_23/0.7)] px-4 py-2 text-[15px] font-medium text-white backdrop-blur">
                    {t("videoCaption")}
                  </p>
                </div>
              ) : (
                <Image
                  src={`/images/${photos[k as keyof typeof photos]}.webp`}
                  alt=""
                  width={580}
                  height={660}
                  sizes="290px"
                  className="h-[260px] w-full rounded-card object-cover md:h-[330px]"
                />
              )}
              <blockquote className="mt-5 flex-1 leading-[1.5] text-heading">“{t(`quotes.${k}.text`)}”</blockquote>
              <figcaption className="mt-6 border-t border-border pt-5">
                <p className="font-medium text-heading">{t(`quotes.${k}.name`)}</p>
                <p className="text-muted-foreground">{t(`quotes.${k}.place`)}</p>
              </figcaption>
            </figure>
          );
        })}
      </div>
      <Container>
        <p className="mt-8 text-sm font-medium text-muted-foreground">{t("note")}</p>
      </Container>
    </section>
  );
}
