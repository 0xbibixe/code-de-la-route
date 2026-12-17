import { localDay } from '../../../engine';
import { plural } from '../../lib/labels';

export { plural };

/** Bonus XP of the end-of-unit chest. */
export const UNIT_CHEST_BONUS_XP = 20;

export type StepId = 'complete' | 'recap' | 'collect' | 'streak' | 'goal' | 'chest' | 'failed' | `achievement:${string}`;

export interface StepFlags {
  practice: boolean;
  failed: boolean;
  streakRose: boolean;
  goalReached: boolean;
  achievements: readonly string[];
  unitCompleted: boolean;
}

/** Ordered end-of-lesson screens. Practice is a single screen; a failed lesson is one sober screen. */
export function buildSteps(f: StepFlags): StepId[] {
  if (f.failed) return ['failed'];
  if (f.practice) return ['complete'];
  const steps: StepId[] = ['complete', 'recap', 'collect'];
  if (f.streakRose) steps.push('streak');
  if (f.goalReached) steps.push('goal');
  for (const id of f.achievements) steps.push(`achievement:${id}`);
  if (f.unitCompleted) steps.push('chest');
  return steps;
}

/** Score-based encouragement (percentage 0..100). */
export function encouragement(pct: number): string {
  if (pct >= 100) return 'Sans faute ! Tu maîtrises ce sujet.';
  if (pct >= 80) return 'Très bien joué, continue comme ça !';
  if (pct >= 60) return 'Pas mal ! Encore un peu et ce sera parfait.';
  return 'Courage : chaque erreur t’apprend quelque chose.';
}

/** 29 000 ms -> "0:29". */
export function formatElapsed(ms: number): string {
  const total = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

/** Spoken form of {@link formatElapsed}: "1 minute 5 secondes". */
export function spokenElapsed(ms: number): string {
  const total = Math.max(0, Math.round(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  const part = (n: number, one: string, many: string) => `${n} ${n > 1 ? many : one}`;
  return m > 0 ? `${part(m, 'minute', 'minutes')} ${part(s, 'seconde', 'secondes')}` : part(s, 'seconde', 'secondes');
}

const WEEK: readonly (readonly [string, string])[] = [
  ['L', 'lundi'],
  ['M', 'mardi'],
  ['M', 'mercredi'],
  ['J', 'jeudi'],
  ['V', 'vendredi'],
  ['S', 'samedi'],
  ['D', 'dimanche'],
];

export interface WeekCell {
  letter: string;
  label: string;
  today: boolean;
  checked: boolean;
}

/** Monday-first week containing `now`; a day is checked when it belongs to the streak run ending today. */
export function weekCells(now: number, tz: string, streak: number): WeekCell[] {
  const t = Date.parse(`${localDay(now, tz)}T00:00:00Z`);
  const dow = (new Date(t).getUTCDay() + 6) % 7;
  return WEEK.map(([letter, label], i) => {
    const offset = i - dow;
    return { letter, label, today: offset === 0, checked: offset <= 0 && -offset < streak };
  });
}
