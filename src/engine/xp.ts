export interface SessionResult {
  correct: number;
  total: number;
  streakDays: number;
  practice: boolean;
}

const BASE_XP = 10;
const XP_PER_CORRECT = 2;
const PERFECT_BONUS = 5;
const STREAK_BONUS_CAP = 10;

export function xpForSession(i: SessionResult): number {
  if (i.practice) return 0;
  const perfect = i.total > 0 && i.correct === i.total;
  return (
    BASE_XP +
    XP_PER_CORRECT * i.correct +
    (perfect ? PERFECT_BONUS : 0) +
    Math.min(Math.max(0, i.streakDays), STREAK_BONUS_CAP)
  );
}
