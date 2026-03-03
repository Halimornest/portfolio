"use client";

import { MotionConfig } from "framer-motion";
import { type ReactNode } from "react";

/**
 * Wraps the application with Framer Motion's MotionConfig.
 *
 * - reducedMotion="user" respects prefers-reduced-motion automatically
 *   for all Framer Motion animate/whileInView/whileHover animations.
 * - Scroll-linked animations (useScroll + useTransform) are NOT affected
 *   by MotionConfig — those use the useReducedMotion() hook directly.
 */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
    </MotionConfig>
  );
}
