export type Blip = 'correct' | 'wrong' | 'done' | 'combo';

const NOTES: Record<Blip, readonly number[]> = {
  correct: [660, 880],
  wrong: [220, 165],
  done: [523, 659, 784],
  combo: [784, 988, 1175],
};
const NOTE_S = 0.11;

let ctx: AudioContext | null | undefined;

function audioContext(): AudioContext | null {
  if (ctx !== undefined) return ctx;
  const Ctor = (globalThis as { AudioContext?: typeof AudioContext }).AudioContext;
  try {
    ctx = Ctor ? new Ctor() : null;
  } catch {
    ctx = null;
  }
  return ctx;
}

/** Tiny synthesized blip. Silent no-op when disabled or when WebAudio is unavailable. */
export function playBlip(kind: Blip, enabled: boolean): void {
  if (!enabled) return;
  const ac = audioContext();
  if (!ac) return;
  try {
    void ac.resume();
    NOTES[kind].forEach((freq, i) => {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      const t0 = ac.currentTime + i * NOTE_S;
      osc.type = kind === 'wrong' ? 'triangle' : 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(0.06, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + NOTE_S);
      osc.connect(gain).connect(ac.destination);
      osc.start(t0);
      osc.stop(t0 + NOTE_S + 0.02);
    });
  } catch {
    // Audio is optional: never let it break a lesson.
  }
}

export type Buzz = 'correct' | 'wrong' | 'combo';

const PATTERNS: Record<Buzz, number | readonly number[]> = {
  correct: 12,
  wrong: [18, 40, 18],
  combo: [10, 30, 10, 30, 16],
};

/**
 * Light haptic tick. No-op when disabled (sound/feedback setting off, reduced motion) or when
 * `navigator.vibrate` is missing (iOS Safari, desktop). Returns whether a pattern was requested.
 */
export function vibrate(kind: Buzz, enabled: boolean): boolean {
  if (!enabled || typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return false;
  try {
    return navigator.vibrate(PATTERNS[kind] as number | number[]);
  } catch {
    return false;
  }
}
