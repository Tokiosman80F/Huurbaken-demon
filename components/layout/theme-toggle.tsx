"use client";

import { MoonHalfRight5Outlined, Sun1Outlined } from "@lineiconshq/free-icons";
import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useSyncExternalStore } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

type Theme = "light" | "dark";
const current = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

// Set before first paint (no flash): saved choice, else the system setting. Inlined in <head>.
export const themeScript = `(function(){try{var s=localStorage.getItem("theme");var d=s?s==="dark":matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.dataset.theme=d?"dark":"light"}catch(e){}})()`;

const apply = (theme: Theme) => {
  document.documentElement.dataset.theme = theme;
  window.dispatchEvent(new Event("themechange"));
};

// Re-render on our own toggles, and follow the system while nothing is saved.
function subscribe(onChange: () => void) {
  const mq = matchMedia("(prefers-color-scheme: dark)");
  const onSystem = (e: MediaQueryListEvent) => {
    if (!localStorage.getItem("theme")) apply(e.matches ? "dark" : "light");
  };
  mq.addEventListener("change", onSystem);
  window.addEventListener("themechange", onChange);
  return () => {
    mq.removeEventListener("change", onSystem);
    window.removeEventListener("themechange", onChange);
  };
}

export function ThemeToggle({ className }: { className?: string }) {
  const t = useTranslations("Header");
  const theme = useSyncExternalStore(subscribe, current, () => null);

  const toggle = () => {
    const next: Theme = current() === "dark" ? "light" : "dark";
    localStorage.setItem("theme", next);
    apply(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t("themeToggle")}
      aria-pressed={theme === "dark"}
      className={cn(
        "relative flex size-11 items-center justify-center overflow-hidden rounded-full text-heading outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        {theme && (
          <motion.span
            key={theme}
            initial={{ opacity: 0, rotate: -60, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 60, scale: 0.6 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="flex"
          >
            <Icon icon={theme === "dark" ? Sun1Outlined : MoonHalfRight5Outlined} size={20} />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
