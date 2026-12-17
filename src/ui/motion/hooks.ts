import { useReducedMotion as useOsReducedMotion } from 'framer-motion';
import { useLayoutEffect, useRef, useState } from 'react';
import { useLearner } from '../../store/useLearner';

/** True when the OS (prefers-reduced-motion, live) or the in-app setting asks for no decorative motion. */
export function useReducedMotion(): boolean {
  const setting = useLearner((s) => s.settings.reducedMotion);
  const os = useOsReducedMotion() ?? false;
  return setting || os;
}

/**
 * Session memory of values already shown, so an animation plays when a value changed while its
 * screen was unmounted (e.g. streak or unlocked lessons after a lesson), never on first load.
 */
const seenValues = new Map<string, number>();
const seenSets = new Map<string, ReadonlySet<string>>();

/** Test helper: start from a fresh session. */
export function forgetSeen(): void {
  seenValues.clear();
  seenSets.clear();
}

/** Counter that increments each time `value` goes up (use it as a React key to replay a CSS class). */
export function useRise(key: string, value: number): number {
  // Read the remembered value during the first render, so several consumers of one key all see it.
  const [initial] = useState(() => seenValues.get(key));
  const last = useRef<number | undefined>(undefined);
  const [rises, setRises] = useState(0);
  // Layout effect: the class is applied before paint, so the final state never flashes first.
  useLayoutEffect(() => {
    const prev = last.current ?? initial;
    if (prev !== undefined && value > prev) setRises((n) => n + 1);
    last.current = value;
    seenValues.set(key, value);
  }, [key, value, initial]);
  return rises;
}

const NONE: ReadonlySet<string> = new Set();

/** Ids that became unlocked since this scope (e.g. a course path) was last shown. Empty on first load. */
export function useNewlyUnlocked(scope: string, unlocked: readonly string[]): ReadonlySet<string> {
  const [initial] = useState(() => seenSets.get(scope));
  const last = useRef<ReadonlySet<string> | undefined>(undefined);
  const [fresh, setFresh] = useState<ReadonlySet<string>>(NONE);
  const signature = unlocked.join('\n');
  useLayoutEffect(() => {
    const now = new Set(signature === '' ? [] : signature.split('\n'));
    const prev = last.current ?? initial;
    if (prev !== undefined) {
      const added = [...now].filter((id) => !prev.has(id));
      if (added.length > 0) setFresh(new Set(added));
    }
    last.current = now;
    seenSets.set(scope, now);
  }, [scope, signature, initial]);
  return fresh;
}
