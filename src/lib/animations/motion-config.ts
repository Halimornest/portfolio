/**
 * Motion Design System — Centralized Constants
 *
 * All timing, easing, stagger, spring, and layer values live here
 * to ensure a cohesive and maintainable motion architecture.
 *
 * Architecture:
 *   timing   → duration presets (seconds)
 *   easing   → cubic-bezier curves (typed tuples)
 *   stagger  → staggerChildren presets
 *   springs  → spring physics presets
 *   layers   → z-index depth system
 */

/* ─── Timing Presets (seconds) ─────────────────────────── */
export const timing = {
  instant: 0.15,
  quick: 0.3,
  smooth: 0.5,
  gentle: 0.7,
  cinematic: 1.0,
  slow: 1.4,
} as const;

/* ─── Easing Curves ───────────────────────────────────── */
export const easing = {
  /** Standard deceleration — most UI transitions */
  standard: [0.16, 1, 0.3, 1] as [number, number, number, number],
  /** Premium deceleration — hero entrances, reveals */
  premium: [0.22, 1, 0.36, 1] as [number, number, number, number],
  /** Symmetric — crossfades, opacity transitions */
  smooth: [0.65, 0, 0.35, 1] as [number, number, number, number],
  /** Subtle overshoot — micro-interactions */
  softBack: [0.34, 1.3, 0.64, 1] as [number, number, number, number],
  /** Natural decelerate */
  decelerate: [0, 0.55, 0.45, 1] as [number, number, number, number],
} as const;

/* ─── Stagger Presets (seconds) ───────────────────────── */
export const stagger = {
  /** Character-level text reveals */
  tight: 0.025,
  /** Fast list items */
  quick: 0.05,
  /** Standard cards / items */
  normal: 0.08,
  /** Relaxed section content blocks */
  relaxed: 0.12,
  /** Cinematic hero entrance sequences */
  cinematic: 0.15,
} as const;

/* ─── Spring Physics ──────────────────────────────────── */
export const springs = {
  snappy: { type: "spring" as const, stiffness: 300, damping: 25, mass: 0.5 },
  smooth: { type: "spring" as const, stiffness: 150, damping: 20, mass: 0.8 },
  gentle: { type: "spring" as const, stiffness: 80, damping: 15, mass: 1 },
  magnetic: { type: "spring" as const, stiffness: 200, damping: 15, mass: 0.2 },
} as const;

/* ─── Depth Layer System (z-index) ────────────────────── */
export const layers = {
  background: 0,    // FloatingShapes, AmbientParticles
  ambient: 1,       // NoiseOverlay
  gradient: 2,      // CrossfadeBackground
  lighting: 3,      // DynamicLighting
  midground: 5,     // Decorative elements
  content: 10,      // Main content sections
  foreground: 20,   // Overlays, dividers
  navbar: 40,       // Fixed navigation
  progress: 60,     // Scroll progress indicator
} as const;

/* ─── Section Gradient Palette ────────────────────────── */
export const sectionGradients = {
  hero: "rgba(108,99,255,0.07)",
  about: "rgba(108,99,255,0.04)",
  projects: "rgba(124,58,237,0.05)",
  contact: "rgba(108,99,255,0.06)",
} as const;
