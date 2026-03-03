import type { Variants, Transition } from "framer-motion";

/* ============================================
   ANIMATION VARIANTS — Premium Motion Library
   
   Naming convention:
   - fade*      → opacity transitions
   - slide*     → positional transitions  
   - stagger*   → parent orchestration
   - scale*     → size transitions
   - float*     → infinite ambient motion
   - reveal*    → premium entrance effects
   - magnetic*  → cursor-reactive effects
   - parallax*  → depth illusion
   ============================================ */

// ── Shared Timing ──────────────────────────────
const smooth: Transition = {
  duration: 0.6,
  ease: [0.16, 1, 0.3, 1], // custom easeOut
};

const gentle: Transition = {
  duration: 0.8,
  ease: [0.16, 1, 0.3, 1],
};

const premium: Transition = {
  duration: 1,
  ease: [0.22, 1, 0.36, 1], // custom expo out — feels expensive
};


// ── Fade Variants ──────────────────────────────

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: smooth,
  },
};

export const fadeInUp: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: smooth,
  },
};

export const fadeInDown: Variants = {
  hidden: {
    opacity: 0,
    y: -24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: smooth,
  },
};

export const fadeInLeft: Variants = {
  hidden: {
    opacity: 0,
    x: -32,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: smooth,
  },
};

export const fadeInRight: Variants = {
  hidden: {
    opacity: 0,
    x: 32,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: smooth,
  },
};

// ── Scale Variants ─────────────────────────────

export const scaleIn: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: smooth,
  },
};

// ── Premium Reveal Variants ────────────────────

export const revealUp: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: premium,
  },
};

export const revealScale: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: premium,
  },
};

export const revealLeft: Variants = {
  hidden: {
    opacity: 0,
    x: -48,
    filter: "blur(4px)",
  },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: premium,
  },
};

export const revealRight: Variants = {
  hidden: {
    opacity: 0,
    x: 48,
    filter: "blur(4px)",
  },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: premium,
  },
};

// ── Line / Divider Reveal ──────────────────────

export const lineExpand: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const lineExpandVertical: Variants = {
  hidden: { scaleY: 0, opacity: 0 },
  visible: {
    scaleY: 1,
    opacity: 1,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ── Stagger Containers ─────────────────────────

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

export const staggerContainerSlow: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

export const staggerContainerPremium: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
};

// ── Navbar Variant ─────────────────────────────

export const navReveal: Variants = {
  hidden: {
    opacity: 0,
    y: -16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      ...gentle,
      delay: 0.4,
    },
  },
};

// ── Hero Specific ──────────────────────────────

export const heroHeadline: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    filter: "blur(10px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const heroSubtext: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.15,
    },
  },
};

export const heroImage: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.88,
    x: 60,
    filter: "blur(12px)",
  },
  visible: {
    opacity: 1,
    scale: 1,
    x: 0,
    filter: "blur(0px)",
    transition: {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.3,
    },
  },
};

// ── Card Hover (for project cards) ─────────────

export const cardHover = {
  y: -6,
  transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
};

export const cardGlowHover = {
  boxShadow: "0 0 40px rgba(108,99,255,0.08), 0 8px 32px rgba(0,0,0,0.3)",
  transition: { duration: 0.35, ease: "easeOut" as const },
};

// ── Floating / Ambient ─────────────────────────

export const floatSlow: Variants = {
  animate: {
    y: [-8, 8, -8],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export const floatMedium: Variants = {
  animate: {
    y: [-12, 12, -12],
    x: [-4, 4, -4],
    transition: {
      duration: 8,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export const floatRotate: Variants = {
  animate: {
    y: [-6, 6, -6],
    rotate: [0, 180, 360],
    transition: {
      y: {
        duration: 7,
        repeat: Infinity,
        ease: "easeInOut",
      },
      rotate: {
        duration: 20,
        repeat: Infinity,
        ease: "linear",
      },
    },
  },
};

export const pulseGlow: Variants = {
  animate: {
    opacity: [0.3, 0.6, 0.3],
    scale: [1, 1.05, 1],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

// ── Gradient Orb Animation ─────────────────────

export const orbFloat: Variants = {
  animate: {
    x: [0, 30, -20, 0],
    y: [0, -40, 20, 0],
    scale: [1, 1.1, 0.95, 1],
    transition: {
      duration: 20,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

// ── Button Micro-interactions ──────────────────

export const buttonHover = {
  scale: 1.03,
  transition: { duration: 0.2, ease: "easeOut" as const },
};

export const buttonTap = {
  scale: 0.97,
  transition: { duration: 0.1, ease: "easeOut" as const },
};

// ── Premium shimmer for accent lines ───────────

export const shimmer: Variants = {
  animate: {
    backgroundPosition: ["200% 0", "-200% 0"],
    transition: {
      duration: 8,
      repeat: Infinity,
      ease: "linear",
    },
  },
};

// ── Counter animation helper ───────────────────

export const counterSpring = {
  type: "spring" as const,
  stiffness: 50,
  damping: 20,
};

// ── Viewport config for whileInView ────────────

export const viewportConfig = {
  once: true,
  amount: 0.2 as const,
  margin: "-50px" as const,
};

export const viewportConfigEager = {
  once: true,
  amount: 0.1 as const,
  margin: "-20px" as const,
};
