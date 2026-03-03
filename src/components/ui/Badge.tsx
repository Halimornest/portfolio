"use client";

/* ============================================
   BADGE — Small label component
   ============================================ */

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent" | "outline";
  className?: string;
}

const variants = {
  default: "bg-bg-surface-light text-text-secondary",
  accent: "bg-accent-muted text-accent",
  outline: "border border-border text-text-secondary",
};

export default function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium tracking-wide ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
