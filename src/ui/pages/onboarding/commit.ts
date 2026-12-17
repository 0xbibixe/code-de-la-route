import { buildProfile, type ExamWhen, type Level } from '../../../engine/profile';
import { DEFAULT_DAILY_GOAL_XP } from '../../../engine/types';
import { useLearner } from '../../../store';
import { updateSettings } from '../../hooks/learner';
import { PREF_KEYS, writePref } from '../../lib/prefs';
import type { Answers } from './flow';

export interface OnboardingResult {
  answers: Answers & { examWhen: ExamWhen; level: Level; goal: number };
}

/** Saves the answers (goal in settings, the rest as the additive profile), then marks onboarding done. */
export function commitOnboarding({ answers }: OnboardingResult, now: number = Date.now()): void {
  updateSettings({ dailyGoalXp: answers.goal });
  const profile = buildProfile({ ...answers, reasons: answers.reasons }, now);
  useLearner.setState({ profile });
  writePref(PREF_KEYS.onboarded, '1');
}

/** Leaves onboarding without answers: default goal, no profile. */
export function skipOnboarding(): void {
  updateSettings({ dailyGoalXp: DEFAULT_DAILY_GOAL_XP });
  writePref(PREF_KEYS.onboarded, '1');
}
