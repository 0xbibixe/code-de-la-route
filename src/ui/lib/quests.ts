import type { Streak } from '../../engine/streak';
import type { LessonRecord } from '../../engine/types';

/** XP bonus of a unit chest, of the daily quest and of the weekly quest. */
export const CHEST_BONUS_XP = 15;
export const DAILY_QUEST_REWARD_XP = 20;
export const WEEKLY_QUEST_REWARD_XP = 40;
/** Perfect lessons needed for the weekly quest. */
export const WEEKLY_TARGET = 3;

const HOUR_MS = 3_600_000;
const DAY_MS = 86_400_000;

const pad = (n: number): string => String(n).padStart(2, '0');
const ymd = (d: Date): string => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** Monday 00:00 (device time) of the week containing `now`. */
export function weekStart(now: number): Date {
  const d = new Date(now);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  d.setHours(0, 0, 0, 0);
  return d;
}

/** Identifier of the week (its Monday as YYYY-MM-DD), used to remember a claimed reward. */
export const weekKey = (now: number): string => ymd(weekStart(now));

/** Next Monday 00:00 after `now`, in epoch ms. */
export function nextWeekStart(now: number): number {
  const d = weekStart(now);
  d.setDate(d.getDate() + 7);
  return d.getTime();
}

/** Lessons finished with a perfect score during the current week. */
export function perfectLessonsThisWeek(done: Readonly<Record<string, LessonRecord>>, now: number): number {
  const from = weekStart(now).getTime();
  return Object.values(done).filter((r) => r.score >= 1 && r.at >= from && r.at <= now + DAY_MS).length;
}

/** "7 h", "45 min": time left rounded up to the displayed unit, never "0". */
export function formatTimeLeft(ms: number): string {
  const safe = Math.max(0, ms);
  if (safe >= 48 * HOUR_MS) return `${Math.ceil(safe / DAY_MS)} j`;
  if (safe >= HOUR_MS) return `${Math.ceil(safe / HOUR_MS)} h`;
  return `${Math.max(1, Math.ceil(safe / 60_000))} min`;
}

export interface WeekDay {
  /** One-letter label (L M M J V S D). */
  label: string;
  /** Full day name for assistive tech. */
  name: string;
  done: boolean;
  today: boolean;
}

const LABELS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'] as const;
const NAMES = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;

const dayNumber = (day: string): number => Math.round(Date.parse(`${day}T00:00:00Z`) / DAY_MS);

/**
 * The current week (Monday first) with the days covered by the live streak ticked.
 * `streakDays` is the displayed streak (0 once it lapsed); the streak ends on `streak.lastDay`.
 */
export function streakWeek(streak: Pick<Streak, 'lastDay'>, streakDays: number, now: number): WeekDay[] {
  const start = weekStart(now);
  const todayKey = ymd(new Date(now));
  const last = streak.lastDay && /^\d{4}-\d{2}-\d{2}$/.test(streak.lastDay) ? dayNumber(streak.lastDay) : null;
  return LABELS.map((label, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const key = ymd(d);
    const n = dayNumber(key);
    const done = last !== null && streakDays > 0 && n <= last && n > last - streakDays;
    return { label, name: NAMES[i]!, done, today: key === todayKey };
  });
}

/** Parses the optional exam date setting (YYYY-MM-DD string or epoch ms); null when absent or invalid. */
export function parseExamDate(raw: unknown): string | null {
  if (typeof raw === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw) && !Number.isNaN(Date.parse(`${raw}T00:00:00Z`))) return raw;
  if (typeof raw === 'number' && Number.isFinite(raw) && raw > 0) return ymd(new Date(raw));
  return null;
}

/** Whole calendar days from today to `examDay` (negative once passed). */
export function daysUntil(examDay: string, now: number): number {
  return dayNumber(examDay) - dayNumber(ymd(new Date(now)));
}

export interface QuestView {
  id: 'daily' | 'weekly';
  title: string;
  value: number;
  target: number;
  rewardXp: number;
  /** Ms left before the quest resets. */
  msLeft: number;
}

export type QuestStatus = 'progress' | 'ready' | 'claimed';

export const questStatus = (q: Pick<QuestView, 'value' | 'target'>, claimed: boolean): QuestStatus =>
  claimed ? 'claimed' : q.value >= q.target ? 'ready' : 'progress';

export const clampProgress = (value: number, target: number): number =>
  target <= 0 ? 0 : Math.min(target, Math.max(0, value));
