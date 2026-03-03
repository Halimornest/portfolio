"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/* ============================================
   GRADIENT ORB — Large soft radial glow
   
   Positioned absolutely within a section.
   Creates depth and focal points.
   Parallax-linked for subtle drift on scroll.
   ============================================ */

interface GradientOrbProps {
  className?: string;
  color?: string;
  size?: number;
  blur?: number;
  opacity?: number;
  parallaxSpeed?: number;
}

export default function GradientOrb({
  className = "",
  color = "var(--color-accent)",
  size = 600,
  blur = 120,
  opacity = 0.04,
  parallaxSpeed = 0.1,
}: GradientOrbProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 100 * parallaxSpeed]);

  return (
    <div ref={ref} className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      <motion.div
        style={{
          y,
          width: size,
          height: size,
          background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
          filter: `blur(${blur}px)`,
          opacity,
          borderRadius: "50%",
        }}
      />
    </div>
  );
}
