"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const particles = [
  { x: 12, y: 8, s: 1.5, d: 28, dl: 0 },
  { x: 85, y: 15, s: 1, d: 35, dl: 4 },
  { x: 45, y: 25, s: 2, d: 30, dl: 2 },
  { x: 72, y: 42, s: 1, d: 40, dl: 6 },
  { x: 28, y: 55, s: 1.5, d: 32, dl: 1 },
  { x: 92, y: 60, s: 1, d: 38, dl: 8 },
  { x: 8, y: 72, s: 2, d: 26, dl: 3 },
  { x: 55, y: 85, s: 1, d: 34, dl: 5 },
  { x: 38, y: 92, s: 1.5, d: 36, dl: 7 },
  { x: 68, y: 78, s: 1, d: 42, dl: 9 },
];

export default function AmbientParticles() {
  const reduced = useReducedMotion();

  if (reduced) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-accent/15"
          style={{
            width: p.s,
            height: p.s,
            left: `${p.x}%`,
            top: `${p.y}%`,
          }}
          animate={{
            y: [0, -20, 8, -15, 0],
            x: [0, 10, -6, 4, 0],
            opacity: [0, 0.6, 0.3, 0.5, 0],
          }}
          transition={{
            duration: p.d,
            repeat: Infinity,
            delay: p.dl,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
