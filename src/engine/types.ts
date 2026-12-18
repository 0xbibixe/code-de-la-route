import type { ExamRecord, ExamSeconds } from './exam';
import type { LearnerProfile } from './profile';
import { freshHearts, type Hearts } from './hearts';
import type { Box } from './srs';
import { freshStreak, type Streak } from './streak';

export interface LearnerSettings {
  dailyGoalXp: number;
  sound: boolean;
  reducedMotion: boolean;
  /** Seconds per question in a mock exam, 0 = no timer; absent = EXAM_SECONDS_PER_QUESTION. */
  examSeconds?: ExamSeconds;
  /** Reading speed of the question voice (0.9 to 1.1); absent = 1. */
  speechRate?: number;
  /** Read each new question aloud as it appears; absent = off. */
  autoRead?: boolean;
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
  /** Mock exam attempts, oldest first, at most EXAM_HISTORY_MAX. */
  exams: ExamRecord[];
  settings: LearnerSettings;
  /** Onboarding answers; additive (absent on older blobs and when onboarding was skipped). */
  profile?: LearnerProfile;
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
    exams: [],
    settings: { dailyGoalXp: DEFAULT_DAILY_GOAL_XP, sound: true, reducedMotion: false },
  };
}
