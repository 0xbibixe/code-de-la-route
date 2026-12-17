import { useEffect, useSyncExternalStore } from 'react';
import { localDay } from '../../engine';
import { localTz } from '../../lib/tz';
import { useLearner } from '../../store';
import { PREF_KEYS, readDaily, readPref, subscribePrefs, writeDaily, type DailyBaseline } from '../lib/prefs';

/**
 * Daily goal bookkeeping. The store only keeps the XP total, so the UI stores, per local day,
 * the total at the start of that day ({day, baseXp}); XP earned today = xp - baseXp.
 * The baseline is maintained at app level (any route, including the lesson player), refreshed at
 * local midnight and when the tab comes back; pages only read it.
 */

/** Time zone used by the running keeper; the single source readers share with it. */
let keeperTz: string = localTz();

const todayBaseline = (day: string): DailyBaseline | null => {
  const d = readDaily();
  return d !== null && d.day === day ? d : null;
};

/** Make sure today has a baseline; a missing, stale (other day) or corrupt value starts at `xp`. */
export function ensureBaseline(xp: number, now: number, tz: string): void {
  const day = localDay(now, tz);
  const d = todayBaseline(day);
  if (d !== null && d.baseXp <= xp) return;
  writeDaily({ day, baseXp: d === null ? xp : Math.min(d.baseXp, xp) });
}

/** XP moved from prevXp to nextXp: the first change of a day counts from prevXp. */
export function recordXpChange(prevXp: number, nextXp: number, now: number, tz: string): void {
  const day = localDay(now, tz);
  const base = todayBaseline(day)?.baseXp ?? prevXp;
  // XP going down means a reset: today restarts from the new total.
  writeDaily({ day, baseXp: Math.min(base, nextXp) });
}

/** Milliseconds until the next local midnight in `tz` (approximate on DST days; re-checked after). */
export function msUntilMidnight(now: number, tz: string): number {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: tz,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date(now));
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  const elapsed = (get('hour') * 3600 + get('minute') * 60 + get('second')) * 1000 + (now % 1000);
  return Math.max(1000, 86_400_000 - elapsed);
}

/** Starts the app-level keeper; returns a cleanup function. */
export function startDailyBaseline(tz: string = localTz()): () => void {
  keeperTz = tz;
  const check = () => ensureBaseline(useLearner.getState().xp, Date.now(), tz);
  let timer: ReturnType<typeof setTimeout> | undefined;
  const schedule = () => {
    clearTimeout(timer);
    // +1s so the timer fires safely after midnight.
    timer = setTimeout(() => {
      check();
      schedule();
    }, msUntilMidnight(Date.now(), tz) + 1000);
  };
  const onWake = () => {
    if (document.visibilityState === 'hidden') return;
    check();
    schedule();
  };

  check();
  schedule();
  const unsubscribe = useLearner.subscribe((s, prev) => {
    if (s.xp !== prev.xp) recordXpChange(prev.xp, s.xp, Date.now(), tz);
  });
  document.addEventListener('visibilitychange', onWake);
  window.addEventListener('focus', onWake);
  return () => {
    clearTimeout(timer);
    unsubscribe();
    document.removeEventListener('visibilitychange', onWake);
    window.removeEventListener('focus', onWake);
  };
}

/** Mount once at the app root. */
export function DailyBaselineKeeper() {
  useEffect(() => startDailyBaseline(), []);
  return null;
}

const readDailyRaw = () => readPref(PREF_KEYS.daily);

/** XP earned today (read-only view of the baseline). */
export function useTodayXp(): number {
  const xp = useLearner((s) => s.xp);
  useSyncExternalStore(subscribePrefs, readDailyRaw);
  const base = todayBaseline(localDay(Date.now(), keeperTz));
  return base === null ? 0 : Math.max(0, xp - base.baseXp);
}
