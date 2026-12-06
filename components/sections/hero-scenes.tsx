import { useTranslations } from "next-intl";
import { sceneLabels, scenes } from "@/lib/hero-scenes.mjs";

// Three original SVG cutaways (our own drawings, static markup) crossfading via CSS in globals.css.
export function HeroScenes() {
  const t = useTranslations();

  return (
    <figure className="mt-6 md:mt-4">
      <div role="img" aria-label={t("Hero.imageAlt")} className="relative aspect-[1200/480] w-full">
        {scenes.map((inner, i) => (
          <svg
            key={sceneLabels[i]}
            viewBox="0 0 1200 480"
            aria-hidden
            focusable="false"
            className="hero-scene absolute inset-0 size-full"
            dangerouslySetInnerHTML={{ __html: inner }}
          />
        ))}
      </div>
      <figcaption className="mt-4 flex justify-center gap-5 sm:gap-10">
        {sceneLabels.map((key) => (
          <span key={key} className="hero-label flex flex-col items-center gap-3 text-center text-[13px] font-medium sm:text-sm">
            <span className="relative block h-[3px] w-16 overflow-hidden rounded-full bg-border sm:w-24">
              <span className="hero-progress absolute inset-0 rounded-full bg-primary" />
            </span>
            {t(`PropertyTypes.${key}` as "PropertyTypes.house")}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
