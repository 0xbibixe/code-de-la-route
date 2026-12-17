export const HEARTS_MAX = 5;
export const HEART_REGEN_MS = 30 * 60_000;
const CORRECT_PER_HEART = 5;

/** `since` is the instant from which the next regenerated heart is counted. */
export interface Hearts {
  readonly count: number;
  readonly since: number;
}

export const freshHearts = (): Hearts => ({ count: HEARTS_MAX, since: 0 });

export function loseHeart(h: Hearts, now: number): Hearts {
  const count = Math.max(0, h.count - 1);
  // Leaving the full state starts the regeneration clock.
  return { count, since: h.count >= HEARTS_MAX ? now : h.since };
}

export function regenHearts(h: Hearts, now: number): Hearts {
  if (h.count >= HEARTS_MAX) return { count: HEARTS_MAX, since: now };
  const gained = Math.floor((now - h.since) / HEART_REGEN_MS);
  if (gained <= 0) return h;
  const count = Math.min(HEARTS_MAX, h.count + gained);
  return { count, since: count >= HEARTS_MAX ? now : h.since + gained * HEART_REGEN_MS };
}

export function practiceReward(h: Hearts, correctCount: number): Hearts {
  const gained = Math.floor(Math.max(0, correctCount) / CORRECT_PER_HEART);
  return { ...h, count: Math.min(HEARTS_MAX, h.count + gained) };
}
