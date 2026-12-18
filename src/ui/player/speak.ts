/** Reading rate bounds and default (Settings offers 0.9, 1 and 1.1). */
export const RATE_MIN = 0.9;
export const RATE_MAX = 1.1;
export const RATE_DEFAULT = 1;
/** How long to wait for the voice list when the browser loads it asynchronously. */
const VOICES_WAIT_MS = 400;

export const clampRate = (rate: number | undefined): number =>
  typeof rate === 'number' && Number.isFinite(rate) ? Math.min(RATE_MAX, Math.max(RATE_MIN, rate)) : RATE_DEFAULT;

/** True when the browser has a speech engine (absent in some webviews and in jsdom). */
export const canSpeak = (): boolean =>
  typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';

/** Best French voice: fr-FR first, then any fr-*, local (offline) voices before network ones. */
export function pickFrenchVoice(voices: readonly SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  const score = (v: SpeechSynthesisVoice): number => {
    const lang = v.lang.toLowerCase().replace('_', '-');
    if (!lang.startsWith('fr')) return -1;
    return (lang === 'fr-fr' ? 2 : 0) + (v.localService ? 1 : 0);
  };
  let best: SpeechSynthesisVoice | undefined;
  for (const v of voices) {
    if (score(v) >= 0 && (!best || score(v) > score(best))) best = v;
  }
  return best;
}

/** Resolves with the voice list, waiting briefly for `voiceschanged` when it starts empty. */
function loadVoices(synth: SpeechSynthesis): Promise<SpeechSynthesisVoice[]> {
  const now = synth.getVoices();
  if (now.length > 0) return Promise.resolve(now);
  return new Promise((resolve) => {
    const done = () => {
      synth.removeEventListener?.('voiceschanged', done);
      clearTimeout(timer);
      resolve(synth.getVoices());
    };
    const timer = setTimeout(done, VOICES_WAIT_MS);
    synth.addEventListener?.('voiceschanged', done);
  });
}

export interface SpeakOptions {
  rate?: number;
  /** Called once when this reading ends, fails or is cut off. */
  onEnd?: () => void;
}

// A reading that is replaced or cancelled must not report its end as if it were the current one.
let currentToken = 0;
// Chrome drops an utterance (and its events) when nothing references it.
const keepAlive = new Set<SpeechSynthesisUtterance>();

/** Reads `text` aloud in French, cutting off whatever was being read. Returns false if unsupported. */
export function speak(text: string, options: SpeakOptions = {}): boolean {
  if (!canSpeak()) return false;
  const synth = window.speechSynthesis;
  const token = ++currentToken;
  synth.cancel();
  void loadVoices(synth).then((voices) => {
    if (token !== currentToken) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'fr-FR';
    u.rate = clampRate(options.rate);
    const voice = pickFrenchVoice(voices);
    if (voice) u.voice = voice;
    const end = () => {
      keepAlive.delete(u);
      if (token === currentToken) options.onEnd?.();
    };
    u.onend = end;
    u.onerror = end;
    keepAlive.add(u);
    synth.speak(u);
  });
  return true;
}

export function stopSpeaking(): void {
  currentToken += 1;
  keepAlive.clear();
  if (canSpeak()) window.speechSynthesis.cancel();
}
