import { useEffect, useState } from 'react';
import { DURATIONS } from '../../../assets/motion';

/**
 * Eased integer count from 0 to `target` (ease-out cubic, motion spec §3); jumps straight to the
 * target when motion is reduced. `landed` turns true once the target is reached.
 */
export function useCountUp(target: number, reduced: boolean): { value: number; landed: boolean } {
  const [value, setValue] = useState(reduced ? target : 0);
  const [landed, setLanded] = useState(reduced);
  useEffect(() => {
    if (reduced || target === 0) {
      setValue(target);
      setLanded(true);
      return undefined;
    }
    let raf = 0;
    // Start on the first frame's own timestamp: rAF and performance.now() clocks may differ.
    let t0: number | null = null;
    const tick = (now: number) => {
      t0 ??= now;
      const p = Math.min(1, Math.max(0, (now - t0) / DURATIONS.xpCountUp));
      setValue(Math.round(target * (1 - (1 - p) ** 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setLanded(true);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, reduced]);
  return { value, landed };
}
