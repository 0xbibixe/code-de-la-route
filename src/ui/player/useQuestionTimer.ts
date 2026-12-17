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
export function useQuestionTimer(seconds: number, resetKey: string | number, onExpire: () => void): number | null {
  const [remaining, setRemaining] = useState(seconds * 1000);
  const expire = useRef(onExpire);
  expire.current = onExpire;
  useEffect(() => {
    if (seconds <= 0) return undefined;
    const end = Date.now() + seconds * 1000;
    setRemaining(seconds * 1000);
    const id = setInterval(() => {
      const left = end - Date.now();
      if (left > 0) {
        setRemaining(left);
        return;
      }
      clearInterval(id);
      setRemaining(0);
      expire.current();
    }, TICK_MS);
    return () => clearInterval(id);
  }, [seconds, resetKey]);
  return seconds > 0 ? remaining : null;
}
