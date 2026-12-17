import { useSyncExternalStore } from 'react';
import { useLearner } from '../../store';
import { readPref, subscribePrefs, writePref } from './prefs';

/** Key of the claimed-rewards record, kept next to the other UI prefs (never touches the learner store schema). */
export const REWARDS_KEY = 'permis-pocket-rewards';

export interface Rewards {
  /** Unit chests already opened (course slugs). */
  chests: string[];
  /** Local day (YYYY-MM-DD) of the last claimed daily quest. */
  daily: string | null;
  /** Week key of the last claimed weekly quest. */
  weekly: string | null;
}

const EMPTY: Rewards = { chests: [], daily: null, weekly: null };

const isKey = (v: unknown): v is string => typeof v === 'string' && v.length > 0 && v.length < 80;

/** Defensive parse: corrupt storage reads as "nothing claimed yet". */
export function parseRewards(raw: string | null): Rewards {
  if (raw === null) return EMPTY;
  try {
    const v = JSON.parse(raw) as Partial<Rewards> | null;
    if (v === null || typeof v !== 'object') return EMPTY;
    return {
      chests: Array.isArray(v.chests) ? v.chests.filter(isKey) : [],
      daily: isKey(v.daily) ? v.daily : null,
      weekly: isKey(v.weekly) ? v.weekly : null,
    };
  } catch {
    return EMPTY;
  }
}

export const readRewards = (): Rewards => parseRewards(readPref(REWARDS_KEY));

const write = (r: Rewards): void => writePref(REWARDS_KEY, JSON.stringify(r));

/** Bonus XP goes straight to the learner total (the daily baseline then counts it as earned today). */
function grantXp(xp: number): void {
  useLearner.setState((s) => ({ xp: s.xp + xp }));
}

/** Opens a unit chest once; returns false when it was already opened. */
export function claimChest(slug: string, xp: number): boolean {
  const r = readRewards();
  if (r.chests.includes(slug)) return false;
  write({ ...r, chests: [...r.chests, slug] });
  grantXp(xp);
  return true;
}

export function claimDaily(day: string, xp: number): boolean {
  const r = readRewards();
  if (r.daily === day) return false;
  write({ ...r, daily: day });
  grantXp(xp);
  return true;
}

export function claimWeekly(week: string, xp: number): boolean {
  const r = readRewards();
  if (r.weekly === week) return false;
  write({ ...r, weekly: week });
  grantXp(xp);
  return true;
}

const readRaw = (): string | null => readPref(REWARDS_KEY);

/** Live view of the claimed rewards. */
export function useRewards(): Rewards {
  const raw = useSyncExternalStore(subscribePrefs, readRaw, readRaw);
  return parseRewards(raw);
}
