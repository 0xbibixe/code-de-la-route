/**
 * UI-only preferences kept outside the learner store (which is owned by the engine branch):
 * onboarding flag, theme, and the per-day XP baseline used by the daily goal ring.
 * All access is wrapped so a denied/full storage never crashes the UI.
 */
export const PREF_KEYS = {
  onboarded: 'permis-pocket-onboarded',
  theme: 'permis-pocket-theme',
  daily: 'permis-pocket-daily',
  /** Local day (YYYY-MM-DD) on which the daily-goal burst last played, so it plays once per day. */
  goalBurst: 'permis-pocket-goal-burst',
  /** Mock exam in progress (question ids, answers so far), so it can be resumed. */
  examRun: 'permis-pocket-exam-run',
} as const;

export type ThemeChoice = 'auto' | 'clair' | 'sombre';
export const THEME_CHOICES: readonly ThemeChoice[] = ['auto', 'clair', 'sombre'];

/**
 * In-memory mirror of every write. It keeps the app usable for the session when storage is
 * denied or throws (private mode, blocked cookies, quota): onboarding can finish and the daily
 * baseline stays readable, it just does not survive a reload.
 */
const memory = new Map<string, string | null>();
/** Keys whose last write did not reach storage: memory holds the newer value. */
const unsynced = new Set<string>();

const fromMemory = (key: string): string | null => memory.get(key) ?? null;

export function readPref(key: string): string | null {
  if (unsynced.has(key)) return fromMemory(key);
  try {
    const storage = globalThis.localStorage;
    return storage ? storage.getItem(key) : fromMemory(key);
  } catch {
    return fromMemory(key);
  }
}

const listeners = new Set<() => void>();

/** Subscribe to preference writes made through writePref (for useSyncExternalStore). */
export function subscribePrefs(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function writePref(key: string, value: string | null): void {
  memory.set(key, value);
  try {
    const storage = globalThis.localStorage;
    if (!storage) throw new Error('localStorage unavailable');
    if (value === null) storage.removeItem(key);
    else storage.setItem(key, value);
    unsynced.delete(key);
  } catch {
    // Storage unavailable: the value lives in memory for this session only.
    unsynced.add(key);
  }
  listeners.forEach((l) => l());
}

export function readTheme(): ThemeChoice {
  const v = readPref(PREF_KEYS.theme);
  return THEME_CHOICES.includes(v as ThemeChoice) ? (v as ThemeChoice) : 'auto';
}

/** Reflect theme choice on <html data-theme>; "auto" removes it so prefers-color-scheme applies. */
export function applyTheme(choice: ThemeChoice): void {
  const root = document.documentElement;
  if (choice === 'auto') delete root.dataset.theme;
  else root.dataset.theme = choice === 'sombre' ? 'dark' : 'light';
}

export function applyReducedMotion(reduced: boolean): void {
  const root = document.documentElement;
  if (reduced) root.dataset.motion = 'reduced';
  else delete root.dataset.motion;
}

export interface DailyBaseline {
  day: string;
  baseXp: number;
}

export function readDaily(): DailyBaseline | null {
  const raw = readPref(PREF_KEYS.daily);
  if (raw === null) return null;
  try {
    const v = JSON.parse(raw) as Partial<DailyBaseline> | null;
    const valid =
      v !== null &&
      typeof v === 'object' &&
      typeof v.day === 'string' &&
      /^\d{4}-\d{2}-\d{2}$/.test(v.day) &&
      typeof v.baseXp === 'number' &&
      Number.isFinite(v.baseXp) &&
      v.baseXp >= 0;
    return valid ? { day: v.day!, baseXp: v.baseXp! } : null;
  } catch {
    return null;
  }
}

export const writeDaily = (d: DailyBaseline): void => writePref(PREF_KEYS.daily, JSON.stringify(d));
