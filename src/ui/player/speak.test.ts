import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { canSpeak, clampRate, pickFrenchVoice, speak, stopSpeaking } from './speak';

const voice = (lang: string, localService = true, name = lang) => ({ lang, localService, name }) as SpeechSynthesisVoice;

describe('clampRate', () => {
  it('keeps the rate within 0.9 and 1.1, default 1', () => {
    expect(clampRate(undefined)).toBe(1);
    expect(clampRate(2)).toBe(1.1);
    expect(clampRate(0.1)).toBe(0.9);
    expect(clampRate(Number.NaN)).toBe(1);
    expect(clampRate(1.05)).toBe(1.05);
  });
});

describe('pickFrenchVoice', () => {
  it('prefers fr-FR, then local voices, and ignores other languages', () => {
    const picked = pickFrenchVoice([voice('en-US'), voice('fr-CA'), voice('fr-FR', false, 'net'), voice('fr-FR', true, 'local')]);
    expect(picked?.name).toBe('local');
    expect(pickFrenchVoice([voice('en-GB')])).toBeUndefined();
  });
});

describe('speak without a speech engine', () => {
  it('reports unsupported and does not throw', () => {
    expect(canSpeak()).toBe(false);
    expect(speak('Bonjour')).toBe(false);
    expect(() => stopSpeaking()).not.toThrow();
  });
});

describe('speak with a speech engine', () => {
  const synth = { cancel: vi.fn(), speak: vi.fn(), getVoices: vi.fn(() => [voice('fr-FR')]), addEventListener: vi.fn(), removeEventListener: vi.fn() };
  class Utterance {
    lang = '';
    rate = 1;
    voice: SpeechSynthesisVoice | null = null;
    onend: (() => void) | null = null;
    onerror: (() => void) | null = null;
    constructor(public text: string) {}
  }
  beforeEach(() => {
    vi.stubGlobal('speechSynthesis', synth);
    vi.stubGlobal('SpeechSynthesisUtterance', Utterance);
    synth.cancel.mockClear();
    synth.speak.mockClear();
  });
  afterEach(() => vi.unstubAllGlobals());

  it('reads in fr-FR at the clamped rate with a French voice, then reports the end once', async () => {
    const onEnd = vi.fn();
    expect(speak('Bonjour', { rate: 5, onEnd })).toBe(true);
    await vi.waitFor(() => expect(synth.speak).toHaveBeenCalledTimes(1));
    const u = synth.speak.mock.calls[0]![0] as Utterance;
    expect([u.lang, u.rate, u.voice?.lang]).toEqual(['fr-FR', 1.1, 'fr-FR']);
    u.onend?.();
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it('a stopped reading never reports its end as the current one', async () => {
    const onEnd = vi.fn();
    speak('Bonjour', { onEnd });
    await vi.waitFor(() => expect(synth.speak).toHaveBeenCalled());
    const u = synth.speak.mock.calls[0]![0] as Utterance;
    stopSpeaking();
    u.onend?.();
    expect(onEnd).not.toHaveBeenCalled();
    expect(synth.cancel).toHaveBeenCalled();
  });
});
