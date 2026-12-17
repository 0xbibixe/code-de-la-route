export type Blip = 'correct' | 'wrong' | 'done';

const NOTES: Record<Blip, readonly number[]> = {
  correct: [660, 880],
  wrong: [220, 165],
  done: [523, 659, 784],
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
