import { COURSE_CATALOG, type CatalogEntry } from '../content/catalog';

/** Answers collected by the first-run onboarding. Everything stays on the device (no account). */
export const EXAM_WHEN = ['week', 'month', 'soon', 'unknown'] as const;
export type ExamWhen = (typeof EXAM_WHEN)[number];

export const LEVELS = ['novice', 'notions', 'revision'] as const;
export type Level = (typeof LEVELS)[number];

export const REASONS = ['job', 'freedom', 'family', 'travel', 'study', 'safety'] as const;
export type Reason = (typeof REASONS)[number];

export interface LearnerProfile {
  examWhen: ExamWhen;
  level: Level;
  reasons: Reason[];
  /** Optional first name, trimmed, at most NAME_MAX characters. */
  name?: string;
  /** Epoch ms of the end of the onboarding. */
  completedAt: number;
  /** Epoch ms of the approximate exam day (absent when the learner does not know yet). */
  examTarget?: number;
  /** Theme slugs suggested for this learner, most useful first. */
  recommended: string[];
}

export const NAME_MAX = 24;
const DAY_MS = 86_400_000;
/** Approximate distance to the exam for each answer. */
const EXAM_DAYS: Record<ExamWhen, number | null> = { week: 7, month: 30, soon: 75, unknown: null };
/** How many themes to recommend: the closer the exam, the tighter the focus. */
const RECOMMEND_COUNT: Record<ExamWhen, number> = { week: 5, month: 8, soon: 12, unknown: 12 };
/** Themes the exam asks about most, studied first by learners who already know the basics. */
const EXAM_FOCUS = ['signalisation', 'priorites-intersections', 'la-route', 'autres-usagers', 'conducteur'];

export const cleanName = (raw: string): string => raw.replace(/\s+/g, ' ').trim().slice(0, NAME_MAX);

export function examTarget(examWhen: ExamWhen, now: number): number | undefined {
  const days = EXAM_DAYS[examWhen];
  return days === null ? undefined : now + days * DAY_MS;
}

/** Whole days left before the approximate exam day (0 when passed); null when unknown. */
export function daysUntilExam(profile: Pick<LearnerProfile, 'examTarget'>, now: number): number | null {
  if (profile.examTarget === undefined) return null;
  return Math.max(0, Math.ceil((profile.examTarget - now) / DAY_MS));
}

/** Theme slugs for a learner: beginners follow the programme order, the others start with what the exam stresses. */
export function recommendThemes(
  level: Level,
  examWhen: ExamWhen,
  catalog: readonly CatalogEntry[] = COURSE_CATALOG,
): string[] {
  const byTheme = [...catalog].sort((a, b) => a.theme - b.theme);
  const focusFirst = level !== 'novice' || examWhen === 'week';
  const ordered = focusFirst
    ? [
        ...EXAM_FOCUS.flatMap((slug) => byTheme.filter((c) => c.slug === slug)),
        ...byTheme.filter((c) => !EXAM_FOCUS.includes(c.slug)),
      ]
    : [...byTheme.filter((c) => c.level === 'debutant'), ...byTheme.filter((c) => c.level !== 'debutant')];
  return ordered.slice(0, RECOMMEND_COUNT[examWhen]).map((c) => c.slug);
}

export function buildProfile(
  a: { examWhen: ExamWhen; level: Level; reasons: readonly Reason[]; name: string },
  now: number,
): LearnerProfile {
  const name = cleanName(a.name);
  const target = examTarget(a.examWhen, now);
  return {
    examWhen: a.examWhen,
    level: a.level,
    reasons: REASONS.filter((r) => a.reasons.includes(r)),
    ...(name ? { name } : {}),
    completedAt: now,
    ...(target === undefined ? {} : { examTarget: target }),
    recommended: recommendThemes(a.level, a.examWhen),
  };
}

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const oneOf = <T extends string>(list: readonly T[], v: unknown): v is T => list.includes(v as T);

export interface ParsedProfile {
  /** Undefined when nothing was stored or the stored value is unusable. */
  profile?: LearnerProfile;
  /** True when stored data had to be dropped (the caller backs the raw blob up). */
  lossy: boolean;
}

/** Validates a persisted profile on read; never throws. Absent is not a loss, anything else invalid is. */
export function parseProfile(raw: unknown): ParsedProfile {
  if (raw === undefined) return { lossy: false };
  if (!isRecord(raw)) return { lossy: true };
  const { examWhen, level, completedAt } = raw;
  if (!oneOf(EXAM_WHEN, examWhen) || !oneOf(LEVELS, level) || typeof completedAt !== 'number' || !Number.isFinite(completedAt) || completedAt < 0) {
    return { lossy: true };
  }
  let lossy = false;
  const rawReasons = Array.isArray(raw.reasons) ? raw.reasons : [];
  if (!Array.isArray(raw.reasons)) lossy = true;
  const reasons = REASONS.filter((r) => rawReasons.includes(r));
  if (reasons.length !== new Set(rawReasons).size) lossy = true;
  const name = typeof raw.name === 'string' ? cleanName(raw.name) : '';
  if (raw.name !== undefined && (typeof raw.name !== 'string' || name !== raw.name)) lossy = true;
  const target = raw.examTarget;
  const hasTarget = typeof target === 'number' && Number.isFinite(target) && target >= 0;
  if (target !== undefined && !hasTarget) lossy = true;
  const recommended = Array.isArray(raw.recommended) ? raw.recommended.filter((s): s is string => typeof s === 'string') : [];
  if (!Array.isArray(raw.recommended) || recommended.length !== raw.recommended.length) lossy = true;
  const profile: LearnerProfile = {
    examWhen,
    level,
    reasons,
    ...(name ? { name } : {}),
    completedAt,
    ...(hasTarget ? { examTarget: target } : {}),
    recommended: [...new Set(recommended)].slice(0, 12),
  };
  return { profile, lossy };
}
