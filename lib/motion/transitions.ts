export const duration = {
  instant: 0.08,
  fast: 0.15,
  normal: 0.25,
  slow: 0.4,
  verySlow: 0.6,
} as const;

export const ease = {
  out: [0.0, 0.0, 0.2, 1] as const,
  in: [0.4, 0.0, 1, 1] as const,
  inOut: [0.4, 0.0, 0.2, 1] as const,
  spring: { type: "spring", stiffness: 400, damping: 30 } as const,
  bouncySpring: { type: "spring", stiffness: 600, damping: 20 } as const,
  softSpring: { type: "spring", stiffness: 200, damping: 25 } as const,
} as const;

export const pageTransition = {
  duration: duration.slow,
  ease: ease.out,
} as const;
