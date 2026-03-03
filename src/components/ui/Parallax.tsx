"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/* ============================================
   PARALLAX — Subtle depth illusion on scroll
   
   Wraps children and applies a gentle Y-axis
   parallax based on scroll position.
   Speed: 0.05–0.15 recommended. Very subtle.
   ============================================ */

interface ParallaxProps {
  children: ReactNode;
  speed?: number;      // 0 = no motion, 0.1 = subtle, 0.3 = noticeable
  direction?: "up" | "down";
  className?: string;
}

export default function Parallax({
  children,
  speed = 0.1,
  direction = "up",
  className = "",
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const multiplier = direction === "up" ? -1 : 1;
  const y = useTransform(scrollYProgress, [0, 1], [0, 200 * speed * multiplier]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div style={{ y }}>
        {children}
      </motion.div>
    </div>
  );
}
