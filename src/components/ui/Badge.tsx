"use client";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent" | "outline";
  className?: string;
}

const variants = {
  default: "bg-bg-surface-light/80 text-text-secondary",
  accent: "border border-accent/25 bg-accent-muted text-accent",
  outline: "border border-border/80 bg-bg-surface/40 text-text-secondary",
};

export default function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
