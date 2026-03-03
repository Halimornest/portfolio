"use client";

import { motion } from "framer-motion";
import { viewportConfig } from "@/lib/animations/variants";
import { easing, stagger as staggerPresets } from "@/lib/animations/motion-config";

interface CharRevealProps {
  children: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  speed?: "fast" | "normal" | "slow";
  animate?: boolean;
}

export default function CharReveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "h2",
  speed = "normal",
  animate: animateOnMount = false,
}: CharRevealProps) {
  const chars = children.split("");

  const staggerMap = {
    fast: staggerPresets.tight,
    normal: 0.03,
    slow: staggerPresets.quick,
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerMap[speed],
        delayChildren: delay,
      },
    },
  };

  const charVariants = {
    hidden: {
      y: "100%",
      opacity: 0,
    },
    visible: {
      y: "0%",
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: easing.premium,
      },
    },
  };

  const motionProps = animateOnMount
    ? { initial: "hidden" as const, animate: "visible" as const }
    : { initial: "hidden" as const, whileInView: "visible" as const, viewport: viewportConfig };

  return (
    <motion.div
      variants={containerVariants}
      {...motionProps}
      className={className}
      aria-label={children}
    >
      <Tag className="flex flex-wrap">
        {chars.map((char, i) => (
          <span key={i} className="inline-block overflow-hidden">
            <motion.span variants={charVariants} className="inline-block">
              {char === " " ? "\u00A0" : char}
            </motion.span>
          </span>
        ))}
      </Tag>
    </motion.div>
  );
}
