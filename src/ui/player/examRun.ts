import type { Question } from '../../content/schema';
import { EXAM_SECONDS_CHOICES, type ExamSeconds } from '../../engine/exam';
import type { Answer } from '../../engine/grade';
import { PREF_KEYS, readPref, writePref } from '../lib/prefs';

/**
 * Mock exam in progress, persisted after every answer so a closed app can offer to resume it.
 * Question ids (not the seed) are stored: content edits cannot silently change a running exam.
 */
export interface ExamRun {
  v: 1;
  seed: number;
  startedAt: number;
  secondsPerQuestion: ExamSeconds;
  ids: string[];
  /** One entry per answered question, in order; null = time ran out. */
  answers: (Answer | null)[];
}

const isAnswer = (v: unknown): boolean => {
  if (v === null || typeof v === 'number' || typeof v === 'boolean') return true;
  if (Array.isArray(v)) return v.every((x) => typeof x === 'number') || v.every((x) => typeof x === 'string') || v.every((x) => typeof x === 'boolean');
  return typeof v === 'object' && Object.values(v as Record<string, unknown>).every((x) => typeof x === 'string');
};

const isSeconds = (v: unknown): v is ExamSeconds => EXAM_SECONDS_CHOICES.some((c) => c === v);

function parseRun(text: string): ExamRun | null {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return null;
  }
  if (typeof raw !== 'object' || raw === null) return null;
  const r = raw as Partial<Record<keyof ExamRun, unknown>>;
  const ids = r.ids;
  const answers = r.answers;
  const valid =
    r.v === 1 &&
    typeof r.seed === 'number' &&
    typeof r.startedAt === 'number' &&
    isSeconds(r.secondsPerQuestion) &&
    Array.isArray(ids) &&
    ids.length > 0 &&
    ids.every((id) => typeof id === 'string') &&
    Array.isArray(answers) &&
    answers.length < ids.length &&
    answers.every(isAnswer);
  return valid ? (raw as ExamRun) : null;
}

/** The stored run, or null when absent or corrupt (a corrupt run is dropped). */
export function readRun(): ExamRun | null {
  const text = readPref(PREF_KEYS.examRun);
  if (text === null) return null;
  const run = parseRun(text);
  if (run === null) clearRun();
  return run;
}

export const writeRun = (run: ExamRun): void => writePref(PREF_KEYS.examRun, JSON.stringify(run));

export const clearRun = (): void => writePref(PREF_KEYS.examRun, null);

/**
 * Questions of a stored run, in order, or null when any of them left the content (the run is then
 * obsolete and must be dropped).
 */
export function resolveRun(run: ExamRun, pool: readonly Question[]): Question[] | null {
  const byId = new Map(pool.map((q) => [q.id, q]));
  const found = run.ids.map((id) => byId.get(id));
  return found.every((q): q is Question => q !== undefined) ? found : null;
}

export const newRun = (questions: readonly Question[], seed: number, secondsPerQuestion: ExamSeconds, now: number): ExamRun => ({
  v: 1,
  seed,
  startedAt: now,
  secondsPerQuestion,
  ids: questions.map((q) => q.id),
  answers: [],
});
