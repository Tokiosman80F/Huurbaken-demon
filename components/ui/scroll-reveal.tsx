"use client";

import { animate } from "motion";
import { useEffect } from "react";

// Scroll reveals with Framer Motion, without turning sections into client components:
// mark any element with data-reveal="up | left | right | text" and it animates in once, the first
// time it scrolls into view. data-reveal-delay (seconds) staggers siblings.
// The hidden start state lives in globals.css; under reduced motion nothing is hidden or moved.
const FROM = {
  up: { opacity: [0, 1], y: [32, 0] },
  left: { opacity: [0, 1], x: [-64, 0] },
  right: { opacity: [0, 1], x: [64, 0] },
  text: { opacity: [0, 1], y: [24, 0], clipPath: ["inset(0 0 100% 0)", "inset(0 0 -20% 0)"], filter: ["blur(6px)", "blur(0px)"] },
} as const;

export function ScrollReveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target: el } of entries) {
          if (!isIntersecting) continue;
          io.unobserve(el);
          const kind = (el.getAttribute("data-reveal") ?? "up") as keyof typeof FROM;
          const delay = Number(el.getAttribute("data-reveal-delay") ?? 0);
          el.setAttribute("data-shown", "");
          animate(el, FROM[kind] ?? FROM.up, { duration: kind === "text" ? 0.9 : 0.7, delay, ease: [0.22, 1, 0.36, 1] });
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    // Sections stream in and pages change client-side, so keep picking up new elements.
    const scan = () =>
      document.querySelectorAll("[data-reveal]:not([data-shown]):not([data-watched])").forEach((el) => {
        el.setAttribute("data-watched", "");
        io.observe(el);
      });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      document.querySelectorAll("[data-watched]").forEach((el) => el.removeAttribute("data-watched"));
    };
  }, []);

  return null;
}
