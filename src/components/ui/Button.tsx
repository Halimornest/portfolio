"use client";

import { motion } from "framer-motion";
import { buttonHover, buttonTap } from "@/lib/animations/variants";

/* ============================================
   BUTTON — Reusable with micro-interactions
   ============================================ */

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  onClick?: () => void;
  className?: string;
  external?: boolean;
}

const variants = {
  primary:
    "bg-accent text-white hover:bg-accent-hover shadow-[0_0_24px_var(--color-accent-glow)]",
  secondary:
    "bg-transparent text-text-primary border border-border hover:border-accent hover:text-accent",
  ghost:
    "bg-transparent text-text-secondary hover:text-text-primary hover:bg-bg-surface-light",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  className = "",
  external = false,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors duration-200 cursor-pointer";

  const combinedClassName = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={combinedClassName}
        whileHover={buttonHover}
        whileTap={buttonTap}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      className={combinedClassName}
      whileHover={buttonHover}
      whileTap={buttonTap}
    >
      {children}
    </motion.button>
  );
}
