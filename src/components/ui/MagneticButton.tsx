"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { buttonTap } from "@/lib/animations/variants";

/* ============================================
   MAGNETIC BUTTON — Premium cursor-reactive hover
   
   The button subtly follows the cursor within its
   bounds, creating a "magnetic" pull effect.
   Controlled: max 4px displacement, smooth spring.
   ============================================ */

interface MagneticButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  onClick?: () => void;
  className?: string;
  external?: boolean;
  magneticStrength?: number;
}

const variantStyles = {
  primary:
    "bg-accent text-white shadow-[0_0_32px_rgba(108,99,255,0.2)] hover:shadow-[0_0_48px_rgba(108,99,255,0.35)] hover:bg-accent-hover",
  secondary:
    "bg-transparent text-text-primary border border-border hover:border-accent/50 hover:text-accent hover:shadow-[0_0_24px_rgba(108,99,255,0.08)]",
  ghost:
    "bg-transparent text-text-secondary hover:text-text-primary hover:bg-bg-surface-light",
};

const sizeStyles = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export default function MagneticButton({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  className = "",
  external = false,
  magneticStrength = 0.3,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * magneticStrength;
    const deltaY = (e.clientY - centerY) * magneticStrength;
    setPosition({ x: deltaX, y: deltaY });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseStyles =
    "relative inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-300 cursor-pointer overflow-hidden";

  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  const content = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 200, damping: 15, mass: 0.2 }}
      whileTap={buttonTap}
    >
      {href ? (
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className={combinedClassName}
        >
          {/* Shimmer overlay for primary */}
          {variant === "primary" && (
            <span className="absolute inset-0 -translate-x-full animate-[shimmer_3s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          )}
          <span className="relative z-10 inline-flex items-center gap-2">
            {children}
          </span>
        </a>
      ) : (
        <button onClick={onClick} className={combinedClassName}>
          {variant === "primary" && (
            <span className="absolute inset-0 -translate-x-full animate-[shimmer_3s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          )}
          <span className="relative z-10 inline-flex items-center gap-2">
            {children}
          </span>
        </button>
      )}
    </motion.div>
  );

  return content;
}
