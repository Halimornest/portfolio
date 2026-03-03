"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Crossfade background gradient system.
 *
 * Renders 4 gradient layers (one per section) that crossfade
 * based on scroll position. Creates a smooth, cinematic background
 * color shift as the user scrolls between sections.
 *
 * Each gradient is very subtle (0.04–0.07 opacity) to maintain
 * the dark theme while adding spatial variation.
 *
 * Gradient placement strategy:
 *   Hero:     top-center glow (drawing eyes up)
 *   About:    right-shifted (complementing left-aligned content)
 *   Projects: left-shifted purple (complementing grid layout)
 *   Contact:  center-bottom (converging focus)
 */

const gradients = [
  "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(108,99,255,0.07) 0%, transparent 70%)",
  "radial-gradient(ellipse 60% 40% at 75% 50%, rgba(108,99,255,0.04) 0%, transparent 60%)",
  "radial-gradient(ellipse 60% 50% at 25% 50%, rgba(124,58,237,0.05) 0%, transparent 65%)",
  "radial-gradient(ellipse 70% 60% at 50% 60%, rgba(108,99,255,0.06) 0%, transparent 70%)",
];

export default function CrossfadeBackground() {
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotion();

  /*
   * Crossfade timing — each layer has an overlap zone
   * where it fades in while the previous fades out.
   */
  const o0 = useTransform(scrollYProgress, [0, 0.15, 0.3], [1, 1, 0]);
  const o1 = useTransform(scrollYProgress, [0.15, 0.28, 0.5, 0.6], [0, 1, 1, 0]);
  const o2 = useTransform(scrollYProgress, [0.45, 0.55, 0.72, 0.82], [0, 1, 1, 0]);
  const o3 = useTransform(scrollYProgress, [0.68, 0.78, 1], [0, 1, 1]);

  if (reduced) return null;

  const opacities = [o0, o1, o2, o3];

  return (
    <div
      className="pointer-events-none fixed inset-0 z-2"
      aria-hidden="true"
    >
      {gradients.map((gradient, i) => (
        <motion.div
          key={i}
          className="absolute inset-0"
          style={{ background: gradient, opacity: opacities[i] }}
        />
      ))}
    </div>
  );
}
