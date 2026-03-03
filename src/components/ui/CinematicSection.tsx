"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface CinematicSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  /**
   * Controls the intensity of the entrance animation.
   * 0 = no cinematic effect, 1 = full effect.
   * @default 0.6
   */
  intensity?: number;
}

/**
 * Wraps a section with scroll-interpolated cinematic entrance.
 *
 * How it works:
 *   - Uses useScroll to track when the section enters the viewport
 *   - Maps scrollYProgress [0, 0.25] → opacity [0, 1] and y [offset, 0]
 *   - Values clamp at full opacity for the remainder of scroll range
 *   - Creates a smooth, scroll-speed-responsive entrance
 *
 * Renders a <section> element with the motion wrapper inside,
 * preserving semantic HTML and scroll anchor compatibility.
 */
export default function CinematicSection({
  children,
  className = "",
  id,
  intensity = 0.6,
}: CinematicSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const yDistance = 50 * intensity;
  const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 0.25], [yDistance, 0]);

  if (reduced) {
    return (
      <section id={id} className={className}>
        {children}
      </section>
    );
  }

  return (
    <section ref={ref} id={id} className={className}>
      <motion.div style={{ opacity, y }}>
        {children}
      </motion.div>
    </section>
  );
}
