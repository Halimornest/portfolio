
export const timing = {
  instant: 0.15,
  quick: 0.3,
  smooth: 0.5,
  gentle: 0.7,
  cinematic: 1.0,
  slow: 1.4,
} as const;

export const easing = {
  standard: [0.16, 1, 0.3, 1] as [number, number, number, number],
  premium: [0.22, 1, 0.36, 1] as [number, number, number, number],
  smooth: [0.65, 0, 0.35, 1] as [number, number, number, number],
  softBack: [0.34, 1.3, 0.64, 1] as [number, number, number, number],
  decelerate: [0, 0.55, 0.45, 1] as [number, number, number, number],
} as const;

export const stagger = {
  tight: 0.025,
  quick: 0.05,
  normal: 0.08,
  relaxed: 0.12,
  cinematic: 0.15,
} as const;

export const springs = {
  snappy: { type: "spring" as const, stiffness: 300, damping: 25, mass: 0.5 },
  smooth: { type: "spring" as const, stiffness: 150, damping: 20, mass: 0.8 },
  gentle: { type: "spring" as const, stiffness: 80, damping: 15, mass: 1 },
  magnetic: { type: "spring" as const, stiffness: 200, damping: 15, mass: 0.2 },
} as const;

export const layers = {
  background: 0,    
  ambient: 1,      
  gradient: 2,      
  lighting: 3,      
  midground: 5,    
  content: 10,      
  foreground: 20, 
  navbar: 40,      
  progress: 60,    
} as const;

export const sectionGradients = {
  hero: "rgba(108,99,255,0.07)",
  about: "rgba(108,99,255,0.04)",
  projects: "rgba(124,58,237,0.05)",
  contact: "rgba(108,99,255,0.06)",
} as const;
