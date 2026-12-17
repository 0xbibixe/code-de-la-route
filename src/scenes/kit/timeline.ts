/**
 * Declarative timeline: describe a scene as steps (drive, blink, wait, ...), compile them to
 * absolute-time segments, then evaluate any actor at any time. Pure functions, no DOM.
 */
import { BLINK_PERIOD_MS } from './theme';
import { poseAt, type Path, type Pose } from './path';

export type EasingName = 'linear' | 'easeIn' | 'easeOut' | 'easeInOut';
export type Easing = EasingName | ((t: number) => number);
export type LampName = 'left' | 'right' | 'hazard' | 'brake' | 'beacon';

export type Step =
  | { readonly kind: 'wait'; readonly duration: number }
  | { readonly kind: 'drive'; readonly actor: string; readonly path: Path; readonly duration: number; readonly easing: Easing }
  | { readonly kind: 'lamp'; readonly actor: string; readonly lamp: LampName; readonly duration: number; readonly blink: boolean }
  | { readonly kind: 'fade'; readonly actor: string; readonly to: number; readonly duration: number }
  | { readonly kind: 'set'; readonly key: string; readonly value: string | number | boolean }
  | { readonly kind: 'seq'; readonly steps: readonly Step[] }
  | { readonly kind: 'par'; readonly steps: readonly Step[] }
  | { readonly kind: 'at'; readonly time: number; readonly step: Step };

/** Pause for `ms` before the next step of the sequence. */
export const wait = (ms: number): Step => ({ kind: 'wait', duration: ms });

/** Move an actor along a path (rotating with the tangent) over `duration` ms. */
export const drive = (actor: string, path: Path, duration: number, easing: Easing = 'easeInOut'): Step => ({
  kind: 'drive',
  actor,
  path,
  duration,
  easing,
});

/** Flash a lamp (turn signal, hazard, beacon) for `duration` ms. */
export const blink = (actor: string, lamp: LampName, duration: number): Step => ({
  kind: 'lamp',
  actor,
  lamp,
  duration,
  blink: true,
});

/** Keep a lamp steadily lit (brake lights) for `duration` ms. */
export const lamp = (actor: string, name: LampName, duration: number): Step => ({
  kind: 'lamp',
  actor,
  lamp: name,
  duration,
  blink: false,
});

/** Fade an actor to opacity `to` (0..1). */
export const fade = (actor: string, to: number, duration: number): Step => ({ kind: 'fade', actor, to, duration });

/** Instantly set a named value (traffic light state, legend step, ...), read with `useValue`. */
export const set = (key: string, value: string | number | boolean): Step => ({ kind: 'set', key, value });

/** Run steps one after the other. The top-level `steps` array is an implicit `seq`. */
export const seq = (...steps: Step[]): Step => ({ kind: 'seq', steps });

/** Run steps at the same time; it lasts as long as the longest one. */
export const par = (...steps: Step[]): Step => ({ kind: 'par', steps });

/** Place a step at an absolute time. It does not move the cursor of the enclosing sequence. */
export const at = (time: number, step: Step): Step => ({ kind: 'at', time, step });

export type Segment =
  | { readonly kind: 'drive'; readonly actor: string; readonly start: number; readonly end: number; readonly path: Path; readonly easing: Easing }
  | { readonly kind: 'lamp'; readonly actor: string; readonly start: number; readonly end: number; readonly lamp: LampName; readonly blink: boolean }
  | { readonly kind: 'fade'; readonly actor: string; readonly start: number; readonly end: number; readonly to: number }
  | { readonly kind: 'set'; readonly key: string; readonly start: number; readonly end: number; readonly value: string | number | boolean };

export interface Timeline {
  readonly segments: readonly Segment[];
  /** Total duration in ms. */
  readonly total: number;
}

interface Compiled {
  readonly segments: readonly Segment[];
  readonly end: number;
}

function compileStep(step: Step, start: number): Compiled {
  switch (step.kind) {
    case 'wait':
      return { segments: [], end: start + step.duration };
    case 'drive':
      return { segments: [{ kind: 'drive', actor: step.actor, start, end: start + step.duration, path: step.path, easing: step.easing }], end: start + step.duration };
    case 'lamp':
      return { segments: [{ kind: 'lamp', actor: step.actor, start, end: start + step.duration, lamp: step.lamp, blink: step.blink }], end: start + step.duration };
    case 'fade':
      return { segments: [{ kind: 'fade', actor: step.actor, start, end: start + step.duration, to: step.to }], end: start + step.duration };
    case 'set':
      return { segments: [{ kind: 'set', key: step.key, start, end: start, value: step.value }], end: start };
    case 'seq':
      return step.steps.reduce<Compiled>(
        (acc, s) => {
          const next = compileStep(s, acc.end);
          return { segments: [...acc.segments, ...next.segments], end: next.end };
        },
        { segments: [], end: start },
      );
    case 'par':
      return step.steps.reduce<Compiled>(
        (acc, s) => {
          const next = compileStep(s, start);
          return { segments: [...acc.segments, ...next.segments], end: Math.max(acc.end, next.end) };
        },
        { segments: [], end: start },
      );
    case 'at': {
      const inner = compileStep(step.step, step.time);
      return { segments: inner.segments, end: start };
    }
  }
}

/** Turn steps into absolute-time segments. `total` covers every segment, even `at` ones. */
export function compile(steps: readonly Step[]): Timeline {
  const { segments, end } = compileStep({ kind: 'seq', steps }, 0);
  const total = segments.reduce((max, s) => Math.max(max, s.end), end);
  return { segments, total };
}

const easings: Record<EasingName, (t: number) => number> = {
  linear: (t) => t,
  easeIn: (t) => t * t,
  easeOut: (t) => 1 - (1 - t) * (1 - t),
  easeInOut: (t) => (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t)),
};

export function applyEasing(easing: Easing, t: number): number {
  const clamped = Math.min(Math.max(t, 0), 1);
  return typeof easing === 'function' ? easing(clamped) : easings[easing](clamped);
}

function sortedFor<K extends Segment['kind']>(tl: Timeline, kind: K, actor: string): Extract<Segment, { kind: K }>[] {
  return tl.segments
    .filter((s): s is Extract<Segment, { kind: K }> => s.kind === kind && 'actor' in s && s.actor === actor)
    .sort((a, b) => a.start - b.start);
}

/** Pose of an actor at time `t`: the last started drive, clamped to its end; `initial` before any. */
export function actorPoseAt(tl: Timeline, actor: string, t: number, initial: Pose): Pose {
  const drives = sortedFor(tl, 'drive', actor).filter((s) => s.start <= t);
  const current = drives[drives.length - 1];
  if (!current) return initial;
  const k = current.end > current.start ? (t - current.start) / (current.end - current.start) : 1;
  return poseAt(current.path, applyEasing(current.easing, k) * current.path.length);
}

/** Opacity of an actor at time `t` (linear fades chained from `initial`). */
export function actorOpacityAt(tl: Timeline, actor: string, t: number, initial = 1): number {
  let from = initial;
  for (const f of sortedFor(tl, 'fade', actor)) {
    if (f.start > t) break;
    const k = f.end > f.start ? Math.min((t - f.start) / (f.end - f.start), 1) : 1;
    if (k < 1) return from + (f.to - from) * k;
    from = f.to;
  }
  return from;
}

/** Lamps used by an actor anywhere in the timeline (so only those are driven). */
export function lampsUsedBy(tl: Timeline, actor: string): ReadonlySet<'left' | 'right' | 'brake' | 'beacon'> {
  const used = new Set<'left' | 'right' | 'brake' | 'beacon'>();
  for (const s of sortedFor(tl, 'lamp', actor)) {
    if (s.lamp === 'hazard') {
      used.add('left');
      used.add('right');
    } else used.add(s.lamp);
  }
  return used;
}

/** Whether a given lamp of an actor is lit at time `t`. */
export function lampOnAt(tl: Timeline, actor: string, lampName: 'left' | 'right' | 'brake' | 'beacon', t: number): boolean {
  return sortedFor(tl, 'lamp', actor).some((s) => {
    const matches = s.lamp === lampName || (s.lamp === 'hazard' && (lampName === 'left' || lampName === 'right'));
    if (!matches || t < s.start || t >= s.end) return false;
    return !s.blink || Math.floor((t - s.start) / (BLINK_PERIOD_MS / 2)) % 2 === 0;
  });
}

/** Last value set for `key` at or before `t`, else `initial`. */
export function valueAt<T extends string | number | boolean>(tl: Timeline, key: string, t: number, initial: T): T {
  let value: T = initial;
  let bestStart = -1;
  for (const s of tl.segments) {
    if (s.kind === 'set' && s.key === key && s.start <= t && s.start >= bestStart) {
      value = s.value as T;
      bestStart = s.start;
    }
  }
  return value;
}
