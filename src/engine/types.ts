import { freshHearts, type Hearts } from './hearts';
import type { Box } from './srs';
import { freshStreak, type Streak } from './streak';

export interface LearnerSettings {
  dailyGoalXp: number;
  sound: boolean;
  reducedMotion: boolean;
}

/** `score` is the ratio correct/total in 0..1 (1 = perfect lesson). */
export interface LessonRecord {
  score: number;
  at: number;
}

export interface LearnerState {
  version: 1;
  xp: number;
  hearts: Hearts;
  streak: Streak;
  boxes: Record<string, Box>;
  lastSeen: Record<string, number>;
  lessonDone: Record<string, LessonRecord>;
  coursePassed: Record<string, number>;
  achievements: string[];
  settings: LearnerSettings;
}

export const DEFAULT_DAILY_GOAL_XP = 30;

export function createInitialState(): LearnerState {
  return {
    version: 1,
    xp: 0,
    hearts: freshHearts(),
    streak: freshStreak(),
    boxes: {},
    lastSeen: {},
    lessonDone: {},
    coursePassed: {},
    achievements: [],
    settings: { dailyGoalXp: DEFAULT_DAILY_GOAL_XP, sound: true, reducedMotion: false },
  };
}
