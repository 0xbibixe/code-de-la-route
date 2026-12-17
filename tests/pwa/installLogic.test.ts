import { describe, expect, it } from 'vitest';
import {
  INSTALL_DISMISSED_KEY,
  installMode,
  isDismissed,
  isIos,
  isStandalone,
  rememberDismissed,
  type KeyValueStore,
} from '../../src/pwa/installLogic';

const IPHONE_SAFARI =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Mobile/15E148 Safari/604.1';
const IPAD_DESKTOP_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Safari/605.1.15';
const ANDROID_CHROME =
  'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36';

function memoryStore(): KeyValueStore & { data: Map<string, string> } {
  const data = new Map<string, string>();
  return { data, getItem: (k) => data.get(k) ?? null, setItem: (k, v) => void data.set(k, v) };
}

describe('isIos', () => {
  it('detects iPhone and iPad (including iPadOS desktop user agent with touch)', () => {
    expect(isIos({ userAgent: IPHONE_SAFARI, platform: 'iPhone', maxTouchPoints: 5 })).toBe(true);
    expect(isIos({ userAgent: IPAD_DESKTOP_UA, platform: 'MacIntel', maxTouchPoints: 5 })).toBe(true);
  });
  it('rejects Android and a real Mac', () => {
    expect(isIos({ userAgent: ANDROID_CHROME, platform: 'Linux armv8l', maxTouchPoints: 5 })).toBe(false);
    expect(isIos({ userAgent: IPAD_DESKTOP_UA, platform: 'MacIntel', maxTouchPoints: 0 })).toBe(false);
  });
});

describe('isStandalone', () => {
  it('true when display-mode is standalone or iOS navigator.standalone', () => {
    expect(isStandalone({ displayModeStandalone: true })).toBe(true);
    expect(isStandalone({ displayModeStandalone: false, navigatorStandalone: true })).toBe(true);
  });
  it('false in a browser tab', () => {
    expect(isStandalone({ displayModeStandalone: false })).toBe(false);
    expect(isStandalone({ displayModeStandalone: false, navigatorStandalone: false })).toBe(false);
  });
});

describe('dismiss memory', () => {
  it('remembers a dismissal in storage', () => {
    const store = memoryStore();
    expect(isDismissed(store)).toBe(false);
    rememberDismissed(store);
    expect(store.data.get(INSTALL_DISMISSED_KEY)).toBe('1');
    expect(isDismissed(store)).toBe(true);
  });
  it('survives a storage that throws (private mode)', () => {
    const broken: KeyValueStore = {
      getItem: () => {
        throw new Error('denied');
      },
      setItem: () => {
        throw new Error('denied');
      },
    };
    expect(isDismissed(broken)).toBe(false);
    expect(() => rememberDismissed(broken)).not.toThrow();
  });
});

describe('installMode', () => {
  const base = { standalone: false, dismissed: false, hasCompletedLesson: true, canPrompt: false, ios: false };
  it('offers the native prompt when the browser provided one', () => {
    expect(installMode({ ...base, canPrompt: true })).toBe('prompt');
  });
  it('shows the iOS hint on iOS without a native prompt', () => {
    expect(installMode({ ...base, ios: true })).toBe('ios');
  });
  it('stays hidden before the first completed lesson, once dismissed, or when installed', () => {
    expect(installMode({ ...base, canPrompt: true, hasCompletedLesson: false })).toBeNull();
    expect(installMode({ ...base, canPrompt: true, dismissed: true })).toBeNull();
    expect(installMode({ ...base, ios: true, standalone: true })).toBeNull();
  });
  it('stays hidden when nothing can install (desktop Firefox, etc.)', () => {
    expect(installMode(base)).toBeNull();
  });
});
