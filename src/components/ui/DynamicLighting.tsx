"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Dynamic lighting illusion — a large radial glow that tracks
 * the user's scroll position, creating the illusion of a spotlight
 * following whichever section is currently in focus.
 *
 * Architecture:
 *   - Primary glow (700px, accent) tracks the main scroll position
 *   - Secondary glow (400px, purple, offset) adds depth variation
 *   - Spring physics create organic, non-linear movement
 *   - Fixed position with z-[3] sits above backgrounds, below content
 *
 * Performance: Uses position (left/top) on absolutely-positioned elements
 * inside a fixed container. The blur filter is static (not animated),
 * applied once during compositing.
 */
export default function DynamicLighting() {
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotion();

  /* Raw position keyframes — glow moves across viewport per section */
  const rawX = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [50, 62, 38, 55, 50]
  );
  const rawY = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [25, 40, 55, 70, 85]
  );

  /* Spring smoothing for organic feel */
  const springConfig = { stiffness: 30, damping: 20, mass: 1 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);

  /* Convert to CSS percentage strings */
  const primaryLeft = useTransform(x, (v: number) => `${v}%`);
  const primaryTop = useTransform(y, (v: number) => `${v}%`);
  const secondaryLeft = useTransform(x, (v: number) => `${v - 15}%`);
  const secondaryTop = useTransform(y, (v: number) => `${v + 10}%`);

  if (reduced) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-3 overflow-hidden"
      aria-hidden="true"
    >
      {/* Primary glow — accent color, larger */}
      <motion.div
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          left: primaryLeft,
          top: primaryTop,
          width: 700,
          height: 700,
          background:
            "radial-gradient(circle, rgba(108,99,255,0.035) 0%, rgba(108,99,255,0.01) 45%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      {/* Secondary glow — purple offset, smaller, softer */}
      <motion.div
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          left: secondaryLeft,
          top: secondaryTop,
          width: 400,
          height: 400,
          background:
            "radial-gradient(circle, rgba(124,58,237,0.025) 0%, transparent 65%)",
          filter: "blur(80px)",
        }}
      />
    </div>
  );
}
