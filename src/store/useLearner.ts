import { create } from 'zustand';
import { persist, type PersistStorage, type StorageValue } from 'zustand/middleware';
import { evaluateAchievements, type TrackCourses } from '../engine/achievements';
import { EXAM_SECONDS_PER_QUESTION, examRecord, pushExamRecord, type ExamGrade } from '../engine/exam';
import { gradeAnswer, type Answer } from '../engine/grade';
import { loseHeart, practiceReward, regenHearts } from '../engine/hearts';
import { pruneIds } from '../engine/prune';
import { dueQuestionIds, nextBox, type Box } from '../engine/srs';
import { touchStreak } from '../engine/streak';
import { createInitialState, type LearnerState } from '../engine/types';
import { xpForSession } from '../engine/xp';
import type { Question } from '../content/schema';
import { localTz } from '../lib/tz';
import { migrateWithReport } from './migrate';

export const STORE_KEY = 'permis-pocket';
export const STORE_VERSION = 1;
/** Raw copy of persisted data that recovery had to drop, so it can be inspected or restored by hand. */
export const BACKUP_KEY = 'permis-pocket-backup';

/** Keeps the raw blob before recovery overwrites it; best effort (storage may be full or denied). */
function backupRaw(raw: unknown, now: number = Date.now()): void {
  try {
    globalThis.localStorage?.setItem(BACKUP_KEY, JSON.stringify({ at: now, data: raw }));
  } catch {
    // No room for a backup: recovery still proceeds with the valid fields.
  }
}

/** Validate/upgrade persisted data; anything dropped on the way is backed up first. */
function recover(raw: unknown): LearnerState {
  const { state, lossy } = migrateWithReport(raw);
  if (lossy) backupRaw(raw);
  return state;
}

export interface LessonCompletion {
  lessonId: string;
  correct: number;
  total: number;
  practice: boolean;
}

export interface LearnerActions {
  /**
   * Grades and records an answer; returns whether it was correct. `practice` (practice and review
   * sessions) never costs a heart; the Leitner box still moves (a wrong answer demotes to box 1).
   */
  answerQuestion: (q: Question, a: Answer, now?: number, practice?: boolean) => boolean;
  /** Records a finished session; returns the XP awarded. */
  completeLesson: (r: LessonCompletion, now?: number, tz?: string) => number;
  /**
   * Records a finished mock exam: history (last 30), XP, streak, achievements, and the missed
   * questions go back to Leitner box 1 (due for review now). Returns the XP awarded.
   */
  completeExam: (grade: ExamGrade, now?: number, tz?: string, secondsPerQuestion?: number) => number;
  markCoursePassed: (slug: string, score?: number, tracks?: TrackCourses) => void;
  regen: (now?: number) => void;
  /** Start a new session: repeated questions then count once per session. */
  startSession: () => void;
  /** Question ids due for review now. */
  dueIds: (now?: number) => string[];
  resetAll: () => void;
  /** Forget review data (boxes, lastSeen) of question ids `keep` rejects; no write when nothing changes. */
  pruneIds: (keep: (id: string) => boolean) => void;
}

export type LearnerStore = LearnerState & LearnerActions;

export interface SyncStorage extends PersistStorage<LearnerState> {
  getItem: (name: string) => StorageValue<LearnerState> | null;
  setItem: (name: string, value: StorageValue<LearnerState>) => void;
  removeItem: (name: string) => void;
}

/** localStorage-backed JSON storage that degrades to memory on any storage or JSON error. */
export function createSafeStorage(
  getStorage: () => Storage | undefined = () => globalThis.localStorage,
): SyncStorage {
  const memory = new Map<string, string>();
  /** Names whose last write did not reach storage: memory holds the newer value. */
  const unsynced = new Set<string>();
  const backend = (): Storage | undefined => {
    try {
      return getStorage();
    } catch {
      return undefined;
    }
  };
  const read = (name: string): string | null => {
    if (unsynced.has(name)) return memory.get(name) ?? null;
    try {
      const storage = backend();
      // Storage is the source of truth (another tab may have changed or removed the value).
      return storage ? storage.getItem(name) : (memory.get(name) ?? null);
    } catch {
      return memory.get(name) ?? null;
    }
  };
  return {
    getItem: (name) => {
      const text = read(name);
      if (text === null) return null;
      try {
        return JSON.parse(text) as StorageValue<LearnerState>;
      } catch {
        return null;
      }
    },
    setItem: (name, value) => {
      const text = JSON.stringify(value);
      memory.set(name, text);
      try {
        const storage = backend();
        if (!storage) throw new Error('storage unavailable');
        storage.setItem(name, text);
        unsynced.delete(name);
      } catch {
        // Storage full/denied: the in-memory copy keeps the session working.
        unsynced.add(name);
      }
    },
    removeItem: (name) => {
      memory.delete(name);
      unsynced.delete(name);
      try {
        backend()?.removeItem(name);
      } catch {
        // Nothing to remove from an unavailable storage.
      }
    },
  };
}

const stateOf = (s: LearnerStore): LearnerState => ({
  version: 1,
  xp: s.xp,
  hearts: s.hearts,
  streak: s.streak,
  boxes: s.boxes,
  lastSeen: s.lastSeen,
  lessonDone: s.lessonDone,
  coursePassed: s.coursePassed,
  achievements: s.achievements,
  exams: s.exams,
  settings: s.settings,
  ...(s.profile ? { profile: s.profile } : {}),
});

const withAchievements = (s: LearnerState, tracks?: TrackCourses): LearnerState => {
  const added = evaluateAchievements(s, tracks);
  return added.length === 0 ? s : { ...s, achievements: [...s.achievements, ...added] };
};

/** Questions already answered in the current session (transient, not persisted). */
let sessionAnswered = new Set<string>();

export const useLearner = create<LearnerStore>()(
  persist(
    (set, get) => ({
      ...createInitialState(),

      answerQuestion: (q, a, now = Date.now(), practice = false) => {
        const correct = gradeAnswer(q, a);
        // A question repeated within one session only counts for its first answer.
        const isRepeat = sessionAnswered.has(q.id);
        sessionAnswered.add(q.id);
        set((s) => ({
          boxes: isRepeat
            ? s.boxes
            : { ...s.boxes, [q.id]: nextBox(s.boxes[q.id] ?? 1, correct) as Box },
          lastSeen: { ...s.lastSeen, [q.id]: now },
          hearts: correct || practice ? s.hearts : loseHeart(regenHearts(s.hearts, now), now),
        }));
        return correct;
      },

      completeLesson: (r, now = Date.now(), tz = localTz()) => {
        const s = get();
        sessionAnswered = new Set();
        // Effective streak: the bonus uses the count after today's touch (a broken streak earns 1).
        const streak = touchStreak(s.streak, now, tz);
        const xp = xpForSession({
          correct: r.correct,
          total: r.total,
          streakDays: streak.count,
          practice: r.practice,
        });
        const score = r.total > 0 ? r.correct / r.total : 0;
        const prev = s.lessonDone[r.lessonId];
        const next = withAchievements({
          ...stateOf(s),
          xp: s.xp + xp,
          streak,
          hearts: r.practice ? practiceReward(s.hearts, r.correct) : s.hearts,
          // Practice never marks a lesson done (no first-lesson / perfect-lesson).
          lessonDone: r.practice
            ? s.lessonDone
            : { ...s.lessonDone, [r.lessonId]: { score: Math.max(score, prev?.score ?? 0), at: now } },
        });
        set(next);
        return xp;
      },

      completeExam: (grade, now = Date.now(), tz = localTz(), secondsPerQuestion) => {
        const s = get();
        const streak = touchStreak(s.streak, now, tz);
        const xp = xpForSession({ correct: grade.score, total: grade.total, streakDays: streak.count, practice: false });
        const missed = Object.fromEntries(grade.wrongIds.map((id) => [id, now]));
        const demoted = Object.fromEntries(grade.wrongIds.map((id) => [id, 1 as Box]));
        const seconds = secondsPerQuestion ?? s.settings.examSeconds ?? EXAM_SECONDS_PER_QUESTION;
        set(
          withAchievements({
            ...stateOf(s),
            xp: s.xp + xp,
            streak,
            boxes: { ...s.boxes, ...demoted },
            lastSeen: { ...s.lastSeen, ...missed },
            exams: pushExamRecord(s.exams, examRecord(grade, now, seconds)),
          }),
        );
        return xp;
      },

      markCoursePassed: (slug, score = 100, tracks) => {
        set((s) =>
          withAchievements({ ...stateOf(s), coursePassed: { ...s.coursePassed, [slug]: score } }, tracks),
        );
      },

      startSession: () => {
        sessionAnswered = new Set();
      },

      regen: (now = Date.now()) => set((s) => ({ hearts: regenHearts(s.hearts, now) })),

      dueIds: (now = Date.now()) => dueQuestionIds(get().boxes, get().lastSeen, now),

      pruneIds: (keep) => {
        const pruned = pruneIds(get(), keep);
        if (pruned) set(pruned);
      },

      resetAll: () => {
        sessionAnswered = new Set();
        set({ ...createInitialState(), profile: undefined });
      },
    }),
    {
      name: STORE_KEY,
      version: STORE_VERSION,
      storage: createSafeStorage(),
      partialize: stateOf,
      migrate: (persisted) => recover(persisted),
      // Also validates same-version payloads, so a hand-edited blob cannot poison the store.
      merge: (persisted, current) => ({ ...current, ...recover(persisted) }),
    },
  ),
);

/**
 * Multi-tab safety: when another tab saves progress (or clears storage), reload it here instead of
 * letting this tab overwrite it with stale state on its next write. Returns an uninstall function.
 */
export function installCrossTabSync(target: Pick<Window, 'addEventListener' | 'removeEventListener'> = window): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key !== STORE_KEY && e.key !== null) return;
    void useLearner.persist.rehydrate();
  };
  target.addEventListener('storage', onStorage);
  return () => target.removeEventListener('storage', onStorage);
}
