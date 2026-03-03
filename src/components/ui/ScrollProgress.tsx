"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Minimal, elegant scroll progress indicator.
 * A thin accent-colored line at the very top of the viewport
 * that fills left-to-right as the user scrolls.
 *
 * Uses spring physics for organic, non-linear response.
 * Hidden when prefers-reduced-motion is enabled.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });
  const reduced = useReducedMotion();

  if (reduced) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-60 h-0.5 origin-left"
      style={{
        scaleX,
        background:
          "linear-gradient(90deg, var(--color-accent), var(--color-accent-hover), var(--color-accent))",
      }}
      aria-hidden="true"
    />
  );
}
