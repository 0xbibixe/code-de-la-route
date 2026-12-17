/**
 * Motion easings. Bezier tuples are framer-motion compatible (`ease: EASE.out`);
 * EASE_CSS gives the same curves as CSS strings; keyframes.css exposes them as --pa-ease-*.
 */
export type Bezier = readonly [number, number, number, number];

export const EASE = {
  /** Default UI entrance; equals the --ease-out token in tokens.css. */
  out: [0.2, 0.8, 0.2, 1],
  /** Overshoot pop (streak +1, node unlock, check mark). */
  pop: [0.34, 1.56, 0.64, 1],
  /** Fast start, long settle (confetti, halos, bursts). */
  burst: [0.15, 0.7, 0.3, 1],
  /** Loops and shakes. */
  inOut: [0.42, 0, 0.58, 1],
  /** Gravity / exits. */
  in: [0.42, 0, 1, 1],
} as const satisfies Record<string, Bezier>;

export type EaseKey = keyof typeof EASE;

export const EASE_CSS: Record<EaseKey, string> = {
  out: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
  pop: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  burst: 'cubic-bezier(0.15, 0.7, 0.3, 1)',
  inOut: 'cubic-bezier(0.42, 0, 0.58, 1)',
  in: 'cubic-bezier(0.42, 0, 1, 1)',
};

/** Optional framer-motion springs that approximate the bezier curves for interruptible gestures. */
export const SPRINGS = {
  /** ~= EASE.pop over 450-600 ms. */
  pop: { type: 'spring', stiffness: 520, damping: 20, mass: 1 },
  /** ~= EASE.out, no overshoot. */
  gentle: { type: 'spring', stiffness: 260, damping: 30, mass: 1 },
} as const;
