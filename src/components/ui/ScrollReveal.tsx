"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { viewportConfig } from "@/lib/animations/variants";

/* ============================================
   SCROLL REVEAL — Wrapper for whileInView
   
   Usage:
   <ScrollReveal>
     <YourComponent />
   </ScrollReveal>
   ============================================ */

interface ScrollRevealProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
}

const directionVariants = {
  up: { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } },
  down: { hidden: { opacity: 0, y: -24 }, visible: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: -32 }, visible: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 32 }, visible: { opacity: 1, x: 0 } },
};

export default function ScrollReveal({
  children,
  className,
  delay = 0,
  direction = "up",
  ...props
}: ScrollRevealProps) {
  const variants = directionVariants[direction];

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      variants={{
        hidden: variants.hidden,
        visible: {
          ...variants.visible,
          transition: {
            duration: 0.6,
            ease: [0.16, 1, 0.3, 1],
            delay,
          },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/* ============================================
   STAGGER REVEAL — Parent with staggered children
   
   Usage:
   <StaggerReveal>
     <motion.div variants={fadeInUp}>Child 1</motion.div>
     <motion.div variants={fadeInUp}>Child 2</motion.div>
   </StaggerReveal>
   ============================================ */

interface StaggerRevealProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
}

export function StaggerReveal({
  children,
  className,
  staggerDelay = 0.1,
  delayChildren = 0.1,
}: StaggerRevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: staggerDelay,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
