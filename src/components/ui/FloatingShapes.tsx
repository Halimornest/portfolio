"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  floatSlow,
  floatMedium,
  floatRotate,
  pulseGlow,
} from "@/lib/animations/variants";

/* ============================================
   FLOATING SHAPES — Subtle ambient background
   
   Renders geometric shapes that float gently.
   Purely decorative, uses pointer-events-none.
   ============================================ */

interface ShapeConfig {
  id: number;
  variant: "slow" | "medium" | "rotate" | "pulse";
  size: number;
  shape: "circle" | "square" | "ring";
  position: { top?: string; bottom?: string; left?: string; right?: string };
  color: string;
  delay: number;
}

const shapes: ShapeConfig[] = [
  {
    id: 1,
    variant: "slow",
    size: 64,
    shape: "circle",
    position: { top: "15%", left: "8%" },
    color: "var(--color-accent)",
    delay: 0,
  },
  {
    id: 2,
    variant: "medium",
    size: 48,
    shape: "ring",
    position: { top: "25%", right: "12%" },
    color: "var(--color-accent)",
    delay: 1,
  },
  {
    id: 3,
    variant: "rotate",
    size: 32,
    shape: "square",
    position: { bottom: "30%", left: "15%" },
    color: "var(--color-accent)",
    delay: 2,
  },
  {
    id: 4,
    variant: "pulse",
    size: 80,
    shape: "circle",
    position: { top: "60%", right: "8%" },
    color: "var(--color-accent)",
    delay: 0.5,
  },
  {
    id: 5,
    variant: "slow",
    size: 24,
    shape: "ring",
    position: { bottom: "20%", right: "25%" },
    color: "var(--color-accent)",
    delay: 1.5,
  },
  {
    id: 6,
    variant: "medium",
    size: 40,
    shape: "circle",
    position: { top: "45%", left: "5%" },
    color: "var(--color-accent)",
    delay: 3,
  },
];

const variantMap = {
  slow: floatSlow,
  medium: floatMedium,
  rotate: floatRotate,
  pulse: pulseGlow,
};

function getShapeStyles(shape: ShapeConfig["shape"], size: number, color: string) {
  const base = {
    width: size,
    height: size,
  };

  switch (shape) {
    case "circle":
      return {
        ...base,
        borderRadius: "50%",
        background: `${color}`,
        opacity: 0.06,
      };
    case "ring":
      return {
        ...base,
        borderRadius: "50%",
        border: `1.5px solid ${color}`,
        opacity: 0.1,
      };
    case "square":
      return {
        ...base,
        borderRadius: "4px",
        border: `1.5px solid ${color}`,
        opacity: 0.08,
      };
  }
}

export default function FloatingShapes() {
  const reduced = useReducedMotion();

  if (reduced) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {shapes.map((shape) => (
        <motion.div
          key={shape.id}
          className="absolute"
          style={{
            ...shape.position,
            ...getShapeStyles(shape.shape, shape.size, shape.color),
          }}
          variants={variantMap[shape.variant]}
          animate="animate"
          initial={{ opacity: 0 }}
          transition={{ delay: shape.delay }}
        />
      ))}
    </div>
  );
}
