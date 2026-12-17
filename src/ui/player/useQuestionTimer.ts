import { useEffect, useRef, useState } from 'react';

const TICK_MS = 200;

/** Spoken warnings, deliberately rare: a countdown read every second would be unbearable. */
export const WARN_AT_SECONDS = [10, 5] as const;

/** Screen-reader text for the remaining time: empty until a warning threshold is crossed. */
export function timerAnnouncement(remainingMs: number, seconds: number): string {
  if (seconds <= 0) return '';
  const hit = WARN_AT_SECONDS.filter((w) => w < seconds && remainingMs <= w * 1000 && remainingMs > 0);
  const lowest = hit.length > 0 ? Math.min(...hit) : null;
  return lowest === null ? '' : `Plus que ${lowest} secondes.`;
}

/**
 * Countdown for the current question, based on a wall-clock deadline (immune to throttled
 * timers). Restarts whenever `resetKey` changes; calls `onExpire` once when it reaches zero.
 * With `seconds <= 0` (no timer) it stays idle and reports null.
 */
export function useQuestionTimer(seconds: number, resetKey: string | number, onExpire: () => void, paused = false): number | null {
  const [remaining, setRemaining] = useState(seconds * 1000);
  const left = useRef(seconds * 1000);
  const expire = useRef(onExpire);
  expire.current = onExpire;
  useEffect(() => {
    if (seconds <= 0) return undefined;
    left.current = seconds * 1000;
    setRemaining(left.current);
  }, [seconds, resetKey]);
  useEffect(() => {
    if (seconds <= 0 || paused) return undefined;
    const end = Date.now() + left.current;
    const id = setInterval(() => {
      left.current = end - Date.now();
      if (left.current > 0) {
        setRemaining(left.current);
        return;
      }
      clearInterval(id);
      setRemaining(0);
      expire.current();
    }, TICK_MS);
    return () => clearInterval(id);
  }, [seconds, resetKey, paused]);
  return seconds > 0 ? remaining : null;
}
