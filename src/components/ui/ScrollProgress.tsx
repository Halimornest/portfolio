"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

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
