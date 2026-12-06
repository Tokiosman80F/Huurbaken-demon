"use client";

import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { sceneLabels, scenes } from "@/lib/hero-scenes.mjs";
import { useCycle } from "@/lib/use-cycle";
import { cn } from "@/lib/utils";

const MS = 6000;

// Three original SVG cutaways crossfading like a looping video. Opacity only: the drawing never shifts.
export function HeroScenes() {
  const t = useTranslations();
  const { i, reduced } = useCycle(scenes.length, MS);

  return (
    <figure className="mt-6 md:mt-4">
      <div role="img" aria-label={t("Hero.imageAlt")} className="hero-scenes relative aspect-[1200/480] w-full">
        <AnimatePresence initial={false}>
          <motion.svg
            key={i}
            viewBox="0 0 1200 480"
            aria-hidden
            focusable="false"
            className="absolute inset-0 size-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
            dangerouslySetInnerHTML={{ __html: scenes[i] }}
          />
        </AnimatePresence>
      </div>
      <figcaption className="mt-4 flex justify-center gap-5 sm:gap-10">
        {sceneLabels.map((key, n) => (
          <span
            key={key}
            className={cn(
              "flex flex-col items-center gap-3 text-center text-[13px] font-medium transition-colors duration-300 sm:text-sm",
              n === i ? "text-heading" : "text-muted-foreground",
            )}
          >
            <span className="relative block h-[3px] w-16 overflow-hidden rounded-full bg-border sm:w-24">
              {n === i && (
                <motion.span
                  key={i}
                  className="absolute inset-0 origin-left rounded-full bg-primary"
                  initial={{ scaleX: reduced ? 1 : 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: MS / 1000, ease: "linear" }}
                />
              )}
            </span>
            {t(`PropertyTypes.${key}` as "PropertyTypes.house")}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
