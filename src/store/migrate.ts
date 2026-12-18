import '../lib/zodConfig';
import { z } from 'zod';
import { EXAM_HISTORY_MAX, EXAM_SECONDS_CHOICES, type ExamRecord } from '../engine/exam';
import { parseProfile } from '../engine/profile';
import { createInitialState, type LearnerState } from '../engine/types';

/** Version of the persisted learner state written by this build. */
export const CURRENT_STATE_VERSION = 1;

/** One step of the version chain: turns a v(n) blob into a v(n+1) blob. */
export type Upgrade = (raw: Readonly<Record<string, unknown>>) => Record<string, unknown>;

/**
 * Version chain: MIGRATIONS[n] upgrades a v(n) blob to v(n+1). Empty while v1 is the only format;
 * add `1: (v1) => ({ ...v1, version: 2, ... })` here when the shape changes.
 */
export const MIGRATIONS: Readonly<Record<number, Upgrade>> = {};

export interface MigrationResult {
  state: LearnerState;
  /** True when persisted data was dropped (corrupt field or entry, unknown version): back it up. */
  lossy: boolean;
}

const BoxSchema = z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]);
const LessonRecordSchema = z.object({ score: z.number(), at: z.number() });
const HeartsSchema = z.object({ count: z.number().int().min(0).max(5), since: z.number() });
const StreakSchema = z.object({
  count: z.number().int().min(0),
  best: z.number().int().min(0),
  lastDay: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable(),
  freezes: z.number().int().min(0),
  graceUsedAt: z.number().nullable(),
});

const ExamRecordSchema = z.object({
  at: z.number(),
  score: z.number().int().min(0),
  total: z.number().int().min(0),
  passed: z.boolean(),
  secondsPerQuestion: z.number().min(0),
  faultsByTheme: z.record(z.string(), z.number().int().min(0)),
});

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/**
 * Builds a per-field parser: each field (and each entry of a map field) is validated on its own,
 * so one corrupt value only resets that value. `onLoss` is called whenever something is dropped.
 */
function fieldParser(onLoss: () => void) {
  const fresh = createInitialState();
  const field = <T,>(schema: z.ZodType<T>, fallback: T) =>
    z.unknown().transform((v): T => {
      if (v === undefined) {
        onLoss();
        return fallback;
      }
      const parsed = schema.safeParse(v);
      if (parsed.success) return parsed.data;
      onLoss();
      return fallback;
    });
  /** Keeps the valid entries of a string-keyed map, drops the others. */
  const entries = <T,>(value: z.ZodType<T>) =>
    z.unknown().transform((v): Record<string, T> => {
      if (!isRecord(v)) {
        onLoss();
        return {};
      }
      const kept = Object.entries(v).flatMap(([k, item]) => {
        const parsed = value.safeParse(item);
        if (parsed.success) return [[k, parsed.data] as const];
        onLoss();
        return [];
      });
      return Object.fromEntries(kept);
    });
  const strings = z.unknown().transform((v): string[] => {
    if (!Array.isArray(v)) {
      onLoss();
      return [];
    }
    const kept = v.filter((x): x is string => typeof x === 'string');
    if (kept.length !== v.length) onLoss();
    return [...new Set(kept)];
  });
  /** Exam history is additive (v1 blobs written before it have none): absent is not a loss. */
  const exams = z.unknown().transform((v): ExamRecord[] => {
    if (v === undefined) return [];
    if (!Array.isArray(v)) {
      onLoss();
      return [];
    }
    const kept = v.flatMap((item) => {
      const parsed = ExamRecordSchema.safeParse(item);
      if (parsed.success) return [parsed.data];
      onLoss();
      return [];
    });
    return kept.slice(-EXAM_HISTORY_MAX);
  });
  /** Additive setting: absent (older blobs) stays absent, an invalid value is a loss. */
  const examSeconds = (v: unknown): Pick<LearnerState['settings'], 'examSeconds'> => {
    if (v === undefined) return {};
    const found = EXAM_SECONDS_CHOICES.find((c) => c === v);
    if (found === undefined) onLoss();
    return found === undefined ? {} : { examSeconds: found };
  };
  const speechRate = (v: unknown): Pick<LearnerState['settings'], 'speechRate'> => {
    if (v === undefined) return {};
    const ok = typeof v === 'number' && v >= 0.9 && v <= 1.1;
    if (!ok) onLoss();
    return ok ? { speechRate: v } : {};
  };
  const autoRead = (v: unknown): Pick<LearnerState['settings'], 'autoRead'> => {
    if (v === undefined) return {};
    if (typeof v !== 'boolean') onLoss();
    return typeof v === 'boolean' ? { autoRead: v } : {};
  };
  const settings = z.unknown().transform((v): LearnerState['settings'] => {
    const raw = isRecord(v) ? v : {};
    if (!isRecord(v)) onLoss();
    return {
      dailyGoalXp: field(z.number().positive(), fresh.settings.dailyGoalXp).parse(raw.dailyGoalXp),
      sound: field(z.boolean(), fresh.settings.sound).parse(raw.sound),
      reducedMotion: field(z.boolean(), fresh.settings.reducedMotion).parse(raw.reducedMotion),
      ...examSeconds(raw.examSeconds),
      ...speechRate(raw.speechRate),
      ...autoRead(raw.autoRead),
    };
  });
  /** Additive onboarding profile: absent is not a loss, an unusable value is dropped. */
  const profile = (v: unknown): Pick<LearnerState, 'profile'> => {
    const parsed = parseProfile(v);
    if (parsed.lossy) onLoss();
    return parsed.profile ? { profile: parsed.profile } : {};
  };
  return (blob: Readonly<Record<string, unknown>>): Omit<LearnerState, 'version'> => ({
    xp: field(z.number().min(0), fresh.xp).parse(blob.xp),
    hearts: field(HeartsSchema, fresh.hearts).parse(blob.hearts),
    streak: field(StreakSchema, fresh.streak).parse(blob.streak),
    boxes: entries(BoxSchema).parse(blob.boxes),
    lastSeen: entries(z.number()).parse(blob.lastSeen),
    lessonDone: entries(LessonRecordSchema).parse(blob.lessonDone),
    coursePassed: entries(z.number()).parse(blob.coursePassed),
    achievements: strings.parse(blob.achievements),
    exams: exams.parse(blob.exams),
    settings: settings.parse(blob.settings),
    ...profile(blob.profile),
  });
}

/** Follows the version chain up to CURRENT_STATE_VERSION; null when there is no path. */
function upgrade(
  raw: Readonly<Record<string, unknown>>,
  migrations: Readonly<Record<number, Upgrade>>,
): Record<string, unknown> | null {
  let blob: Record<string, unknown> = { ...raw };
  for (let guard = 0; guard <= CURRENT_STATE_VERSION; guard += 1) {
    const version = blob.version;
    if (version === CURRENT_STATE_VERSION) return blob;
    if (typeof version !== 'number') return null;
    const step = migrations[version];
    if (!step) return null;
    blob = step(blob);
  }
  return null;
}

/**
 * Validate and upgrade persisted data. Nothing stored yields a fresh state; a known version is
 * upgraded through MIGRATIONS then validated field by field (bad values reset to their default);
 * an unknown version or a non-object yields a fresh state. `lossy` reports any dropped data.
 */
export function migrateWithReport(
  raw: unknown,
  migrations: Readonly<Record<number, Upgrade>> = MIGRATIONS,
): MigrationResult {
  if (raw === null || raw === undefined) return { state: createInitialState(), lossy: false };
  if (!isRecord(raw)) return { state: createInitialState(), lossy: true };
  const blob = upgrade(raw, migrations);
  if (blob === null) return { state: createInitialState(), lossy: true };
  let lossy = false;
  const fields = fieldParser(() => {
    lossy = true;
  })(blob);
  return { state: { version: CURRENT_STATE_VERSION, ...fields }, lossy };
}

/** Validate persisted data (see migrateWithReport); never throws. */
export function migrate(raw: unknown): LearnerState {
  return migrateWithReport(raw).state;
}
