import type { Verdict } from './FeedbackBar';

/** Streak lengths that get a flame burst. */
export const COMBO_MILESTONES: readonly number[] = [3, 5, 10];
/** A flame chip is shown from this streak length on. */
export const COMBO_MIN = 3;

export const isComboMilestone = (n: number): boolean => COMBO_MILESTONES.includes(n);

/** Next streak of consecutive right answers: +1 on a right one, back to 0 on a wrong one. */
export function nextCombo(prev: number, verdict: Verdict): number {
  if (verdict === 'correct') return prev + 1;
  if (verdict === 'wrong') return 0;
  return prev;
}
