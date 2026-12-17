import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createInitialState } from '../../src/engine/types';
import { installCrossTabSync, STORE_KEY, STORE_VERSION, useLearner } from '../../src/store/useLearner';

/** What another tab does: write the persisted blob, then the browser fires `storage` here. */
function otherTabWrites(state: object): void {
  const value = JSON.stringify({ state, version: STORE_VERSION });
  localStorage.setItem(STORE_KEY, value);
  window.dispatchEvent(new StorageEvent('storage', { key: STORE_KEY, newValue: value }));
}

let uninstall: () => void = () => {};
beforeEach(() => {
  localStorage.clear();
  useLearner.getState().resetAll();
  uninstall = installCrossTabSync(window);
});
afterEach(() => uninstall());

describe('cross-tab sync', () => {
  it('rehydrates when another tab saves progress, instead of overwriting it later', () => {
    otherTabWrites({ ...createInitialState(), xp: 240, achievements: ['first-lesson'] });
    expect(useLearner.getState().xp).toBe(240);
    expect(useLearner.getState().achievements).toEqual(['first-lesson']);
  });

  it('ignores other keys and stops listening once uninstalled', () => {
    window.dispatchEvent(new StorageEvent('storage', { key: 'pocket-academy-theme', newValue: 'sombre' }));
    expect(useLearner.getState().xp).toBe(0);
    uninstall();
    otherTabWrites({ ...createInitialState(), xp: 99 });
    expect(useLearner.getState().xp).toBe(0);
  });

  it('a reset in another tab (key removed) resets this tab too', () => {
    useLearner.setState({ xp: 50 });
    localStorage.removeItem(STORE_KEY);
    window.dispatchEvent(new StorageEvent('storage', { key: STORE_KEY, newValue: null }));
    expect(useLearner.getState().xp).toBe(0);
  });
});
