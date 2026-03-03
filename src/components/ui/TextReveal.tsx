"use client";

import { motion } from "framer-motion";
import { viewportConfig } from "@/lib/animations/variants";

/* ============================================
   TEXT REVEAL — Premium character/word animation
   
   Splits text and animates each word with stagger.
   Uses clip-path mask for a "reveal from below" effect.
   ============================================ */

interface TextRevealProps {
  children: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  staggerSpeed?: number;
  animate?: boolean; // false = whileInView, true = on mount
}

export default function TextReveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "h2",
  staggerSpeed = 0.04,
  animate = false,
}: TextRevealProps) {
  const words = children.split(" ");

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerSpeed,
        delayChildren: delay,
      },
    },
  };

  const wordVariants = {
    hidden: {
      y: "100%",
      opacity: 0,
    },
    visible: {
      y: "0%",
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    },
  };

  const motionProps = animate
    ? { initial: "hidden" as const, animate: "visible" as const }
    : {
        initial: "hidden" as const,
        whileInView: "visible" as const,
        viewport: viewportConfig,
      };

  return (
    <motion.div
      variants={containerVariants}
      {...motionProps}
      className={className}
      aria-label={children}
    >
      <Tag className="flex flex-wrap">
        {words.map((word, i) => (
          <span key={i} className="overflow-hidden inline-flex mr-[0.3em]">
            <motion.span variants={wordVariants} className="inline-block">
              {word}
            </motion.span>
          </span>
        ))}
      </Tag>
    </motion.div>
  );
}
