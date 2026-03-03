"use client";

import { motion } from "framer-motion";
import { lineExpand, viewportConfig } from "@/lib/animations/variants";

/* ============================================
   SECTION DIVIDER — Animated accent line
   
   Expands from center on scroll into view.
   Subtle gradient glow beneath.
   ============================================ */

interface SectionDividerProps {
  className?: string;
  variant?: "default" | "accent" | "gradient";
}

export default function SectionDivider({
  className = "",
  variant = "gradient",
}: SectionDividerProps) {
  return (
    <div className={`relative ${className}`} aria-hidden="true">
      {/* Main line */}
      <motion.div
        variants={lineExpand}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        className="mx-auto h-px origin-center"
        style={{
          maxWidth: variant === "accent" ? "120px" : "100%",
          background:
            variant === "gradient"
              ? "linear-gradient(90deg, transparent, var(--color-border-light) 20%, var(--color-accent) 50%, var(--color-border-light) 80%, transparent)"
              : variant === "accent"
                ? "var(--color-accent)"
                : "linear-gradient(90deg, transparent, var(--color-border) 50%, transparent)",
        }}
      />

      {/* Glow beneath (accent/gradient only) */}
      {variant !== "default" && (
        <motion.div
          variants={lineExpand}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mx-auto mt-px h-px origin-center opacity-50 blur-sm"
          style={{
            maxWidth: variant === "accent" ? "80px" : "60%",
            background:
              "linear-gradient(90deg, transparent, var(--color-accent) 50%, transparent)",
          }}
        />
      )}
    </div>
  );
}
