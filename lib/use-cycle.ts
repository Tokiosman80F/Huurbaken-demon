"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

// Index that advances every `ms`; frozen on 0 under reduced motion.
export function useCycle(count: number, ms: number) {
  const reduced = useReducedMotion() ?? false;
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const id = setTimeout(() => setI((n) => (n + 1) % count), ms);
    return () => clearTimeout(id);
  }, [i, count, ms, reduced]);
  return { i, reduced };
}
