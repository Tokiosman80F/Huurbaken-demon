"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

// The promise in brand green with a hand-drawn underline that draws itself once.
export function Highlight({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <span className="relative inline-block text-primary sm:whitespace-nowrap">
      {children}
      <svg aria-hidden viewBox="0 0 300 14" preserveAspectRatio="none" className="absolute -bottom-[0.14em] left-0 h-[0.22em] w-full overflow-visible">
        <motion.path
          d="M3 9.5C52 4 104 3.2 152 5.4c46 2 94 3.6 145-.8"
          fill="none"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeLinecap="round"
          initial={{ pathLength: reduced ? 1 : 0, opacity: reduced ? 1 : 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.35, ease }}
        />
      </svg>
    </span>
  );
}

// Lead, offer bar and chips arrive one after another. The h1 is never hidden (it is the LCP text).
export function Reveal({ children, order, className }: { children: ReactNode; order: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 + order * 0.08, ease }}
    >
      {children}
    </motion.div>
  );
}
