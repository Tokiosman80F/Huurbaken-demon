"use client";

import { useEffect, useRef } from "react";

// An amber ring that trails the cursor dot (the dot itself is the CSS cursor in globals.css).
// Mouse only, off under reduced motion. Grows over anything clickable.
const CLICKABLE = "a, button, [role='button'], [role='tab'], [role='option'], [role='combobox'], label, select, summary";

export function CursorRing() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = -100, y = -100, rx = x, ry = y, frame = 0;

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      el.dataset.on = "true";
      el.dataset.hover = String(!!(e.target as Element).closest?.(CLICKABLE));
    };
    const leave = () => (el.dataset.on = "false");
    const tick = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      el.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      frame = requestAnimationFrame(tick);
    };

    addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    frame = requestAnimationFrame(tick);
    return () => {
      removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={ref} aria-hidden className="cursor-ring" data-on="false" />;
}
