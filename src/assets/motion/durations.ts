/**
 * Motion durations in milliseconds. Mirrors docs/design/motion-spec.md and the Figma
 * "Pocket Academy — Étincelle & Motion" file (page "d · Motion"). Keep in sync with keyframes.css.
 */
export const DURATIONS = {
  /** Streak flame idle flicker, one loop. */
  flameFlicker: 1600,
  /** Streak +1: flame pop. */
  streakPop: 600,
  /** Streak +1: expanding ring behind the flame. */
  streakRing: 550,
  /** XP counter ticking from old to new value. */
  xpCountUp: 700,
  /** XP chip pulse once the count-up lands. */
  xpPulse: 300,
  /** Floating "+n" label above the XP chip. */
  xpGainFloat: 900,
  /** Feedback bar slide-up after "Vérifier". */
  feedbackIn: 320,
  /** Gentle horizontal shake (wrong answer), starts after feedbackIn. */
  shake: 360,
  /** One confetti particle flight (lesson complete). */
  confetti: 1000,
  /** One spark falling in the spark rain. */
  sparkRain: 1000,
  /** Delay step between spark-rain drops. */
  sparkRainStagger: 80,
  /** Lesson progress bar fill. */
  progressFill: 600,
  /** Shine sweep after the fill lands. */
  progressShine: 500,
  /** Path node unlock pop (lock fade + colour + overshoot). */
  unlock: 620,
  /** Halo ring released by the unlock. */
  unlockHalo: 500,
  /** Heart lost: shake + dim. */
  heartLoss: 620,
  /** Daily-goal ring stroke fill. */
  goalRingFill: 700,
  /** Daily-goal completion burst (ring pulse + 8 sparks). */
  goalBurst: 500,
  /** Mascot idle bob, thinking sway, sleepy breathe (one loop each). */
  mascotLoop: 2400,
  /** Mascot celebrate jump with landing squash. */
  mascotJump: 700,
  /** Decorative sparkle twinkle loop. */
  twinkle: 1200,
  /** Opacity-only fallback used under prefers-reduced-motion. */
  reducedFade: 160,
} as const;

export type DurationKey = keyof typeof DURATIONS;

/** Seconds, for framer-motion `transition.duration`. */
export const seconds = (key: DurationKey): number => DURATIONS[key] / 1000;
