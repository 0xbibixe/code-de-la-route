import { MotionValue, motionValue, useMotionValueEvent, useReducedMotion } from 'framer-motion';
import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { compile, valueAt, type Step, type Timeline } from './timeline';

export interface TimelineOptions {
  /** Run (true) or pause (false). Going false -> true after the end restarts from 0 (replay). */
  readonly playing: boolean;
  /** Called once each time the timeline reaches its end (immediately when motion is reduced). */
  readonly onEnd?: () => void;
}

export interface TimelineHandle {
  readonly timeline: Timeline;
  /** Current time in ms, as a framer-motion value (no React re-render per frame). */
  readonly clock: MotionValue<number>;
  /** True when the user prefers reduced motion: the scene shows its final frame, static. */
  readonly reduced: boolean;
}

export const TimelineContext = createContext<TimelineHandle | null>(null);

export function useTimelineContext(): TimelineHandle {
  const handle = useContext(TimelineContext);
  if (!handle) throw new Error('Actor and legends must be rendered inside <SceneFrame timeline={...}>');
  return handle;
}

/**
 * Drive a declarative timeline. Pass a stable `steps` array (module constant or useMemo).
 * Reduced motion: the clock is parked at the end, so every actor and legend is in its final state.
 */
export function useTimeline(steps: readonly Step[], options: TimelineOptions): TimelineHandle {
  const { playing, onEnd } = options;
  const reduced = useReducedMotion() ?? false;
  const timeline = useMemo(() => compile(steps), [steps]);
  const clock = useMemo(() => motionValue(reduced ? timeline.total : 0), [timeline, reduced]);
  const endRef = useRef(onEnd);
  useEffect(() => {
    endRef.current = onEnd;
  }, [onEnd]);

  useEffect(() => {
    if (!playing) return undefined;
    if (reduced) {
      clock.set(timeline.total);
      endRef.current?.();
      return undefined;
    }
    if (clock.get() >= timeline.total) clock.set(0);
    let frame = 0;
    let base: number | null = null;
    const startAt = clock.get();
    const tick = (now: number): void => {
      base ??= now - startAt;
      const t = Math.min(now - base, timeline.total);
      clock.set(t);
      if (t >= timeline.total) {
        endRef.current?.();
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, reduced, timeline, clock]);

  return useMemo(() => ({ timeline, clock, reduced }), [timeline, clock, reduced]);
}

/**
 * Discrete value set by `set(key, value)` steps, as React state: re-renders only when it changes
 * (traffic light state, current legend step, ...).
 */
export function useValue<T extends string | number | boolean>(handle: TimelineHandle, key: string, initial: T): T {
  const [value, setValue] = useState<T>(() => valueAt(handle.timeline, key, handle.clock.get(), initial));
  useMotionValueEvent(handle.clock, 'change', (t) => setValue(valueAt(handle.timeline, key, t, initial)));
  useEffect(() => {
    setValue(valueAt(handle.timeline, key, handle.clock.get(), initial));
  }, [handle, key, initial]);
  return value;
}
