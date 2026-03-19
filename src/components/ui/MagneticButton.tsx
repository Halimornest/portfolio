"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { buttonTap } from "@/lib/animations/variants";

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
    "border border-accent/50 bg-accent text-slate-900 shadow-[0_0_26px_var(--color-accent-glow)] hover:bg-accent-hover hover:shadow-[0_0_38px_var(--color-accent-glow)] focus-visible:ring-2 focus-visible:ring-accent/60",
  secondary:
    "border border-border bg-bg-surface/55 text-text-primary hover:border-accent/50 hover:text-accent focus-visible:ring-2 focus-visible:ring-accent/60",
  ghost:
    "bg-transparent text-text-secondary hover:bg-bg-surface-light/70 hover:text-text-primary focus-visible:ring-2 focus-visible:ring-accent/60",
};

const sizeStyles = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-7 py-3.5 text-base sm:px-8 sm:py-4 sm:text-lg",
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
    "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl font-semibold transition-all duration-300 cursor-pointer focus-visible:outline-none";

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

          {variant === "primary" && (
            <span className="absolute inset-0 -translate-x-full animate-[shimmer_3s_ease-in-out_infinite] bg-linear-to-r from-transparent via-white/10 to-transparent" />
          )}
          <span className="relative z-10 inline-flex items-center gap-2">
            {children}
          </span>
        </a>
      ) : (
        <button onClick={onClick} className={combinedClassName}>
          {variant === "primary" && (
            <span className="absolute inset-0 -translate-x-full animate-[shimmer_3s_ease-in-out_infinite] bg-linear-to-r from-transparent via-white/10 to-transparent" />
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
