"use client";

import { useEffect, useState } from "react";

/**
 * Detects the user's `prefers-reduced-motion` system preference.
 *
 * Usage:
 *   const reduced = useReducedMotion();
 *   if (reduced) return null; // skip decorative animations
 *
 * For Framer Motion animations, MotionConfig with reducedMotion="user"
 * handles them automatically. This hook is for conditional JSX rendering
 * (e.g. returning null to skip ambient particles, scroll progress, etc.).
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return reduced;
}
