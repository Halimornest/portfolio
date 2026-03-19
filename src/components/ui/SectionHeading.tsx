import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { revealUp } from "@/lib/animations/variants";

interface SectionHeadingProps {
  label: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  label,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <motion.div
      variants={revealUp}
      className={`flex flex-col gap-5 ${isCenter ? "items-center text-center" : "items-start text-left"} ${className}`}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
        {label}
      </p>

      <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      <span className={`h-px w-20 bg-linear-to-r from-accent/90 to-transparent ${isCenter ? "mx-auto" : ""}`} />

      {description && (
        <p className="max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}