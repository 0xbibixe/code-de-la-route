export interface Streak {
  readonly count: number;
  readonly best: number;
  /** Local calendar day (YYYY-MM-DD) of the last counted activity. */
  readonly lastDay: string | null;
  /**
   * Reserved: no streak-freeze feature exists. Kept (always 0) so persisted v1 states stay valid;
   * drop it in a future state version through the migration chain.
   */
  readonly freezes: number;
  /** Epoch ms when the one-missed-day grace was last consumed. */
  readonly graceUsedAt: number | null;
}

const DAY_MS = 86_400_000;
const GRACE_COOLDOWN_MS = 7 * DAY_MS;

export const freshStreak = (): Streak => ({
  count: 0,
  best: 0,
  lastDay: null,
  freezes: 0,
  graceUsedAt: null,
});

const makeFormatter = (timeZone: string) =>
  new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' });

/** An invalid tz name makes Intl throw RangeError; fall back to UTC rather than crash callers. */
function formatterFor(tz: string): Intl.DateTimeFormat {
  try {
    return makeFormatter(tz);
  } catch {
    return makeFormatter('UTC');
  }
}

/** Local calendar day in `tz` as YYYY-MM-DD. */
export function localDay(now: number, tz: string): string {
  const parts = formatterFor(tz).formatToParts(new Date(now));
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  return `${get('year')}-${get('month')}-${get('day')}`;
}

/** Day number of a YYYY-MM-DD string (DST-proof: pure calendar arithmetic in UTC). */
const dayNumber = (day: string): number => Math.round(Date.parse(`${day}T00:00:00Z`) / DAY_MS);

const graceAvailable = (s: Streak, now: number): boolean =>
  s.graceUsedAt === null || now - s.graceUsedAt >= GRACE_COOLDOWN_MS;

const withCount = (s: Streak, count: number, lastDay: string, graceUsedAt = s.graceUsedAt): Streak => ({
  ...s,
  count,
  best: Math.max(s.best, count),
  lastDay,
  graceUsedAt,
});

export function touchStreak(s: Streak, now: number, tz: string): Streak {
  const today = localDay(now, tz);
  if (s.lastDay === null) return withCount(s, 1, today);
  const gap = dayNumber(today) - dayNumber(s.lastDay);
  if (gap <= 0) return s; // same day, or clock set backwards
  if (gap === 1) return withCount(s, s.count + 1, today);
  if (gap === 2 && graceAvailable(s, now)) return withCount(s, s.count + 1, today, now);
  return withCount(s, 1, today);
}

/**
 * Display streak: `s.count` while the next touch would still continue it (last activity today,
 * yesterday, or the day before with grace available), else 0. `s.count` itself is only updated
 * by touchStreak, so it can be stale after a long absence.
 */
export function currentStreak(s: Streak, now: number, tz: string): number {
  if (s.lastDay === null) return 0;
  const gap = dayNumber(localDay(now, tz)) - dayNumber(s.lastDay);
  if (gap <= 1) return s.count;
  return gap === 2 && graceAvailable(s, now) ? s.count : 0;
}
