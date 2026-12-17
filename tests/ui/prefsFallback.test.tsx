import { act, fireEvent, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderApp } from './render';
import { completeOnboarding } from './onboardingFlow';
import { fixtureCourse } from '../fixtures/course';
import { createInitialState } from '../../src/engine/types';
import { useLearner } from '../../src/store';
import { PREF_KEYS, readPref, writePref } from '../../src/ui/lib/prefs';

const denied = () => {
  throw new Error('SecurityError: storage denied');
};

/** A localStorage whose reads and/or writes throw (private mode, blocked cookies, quota). */
function stubStorage({ readThrows, writeThrows }: { readThrows: boolean; writeThrows: boolean }) {
  const real = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => (readThrows ? denied() : (real.get(k) ?? null)),
    setItem: (k: string, v: string) => (writeThrows ? denied() : void real.set(k, v)),
    removeItem: (k: string) => (writeThrows ? denied() : void real.delete(k)),
    clear: () => real.clear(),
    key: () => null,
    length: 0,
  });
}

afterEach(() => vi.unstubAllGlobals());

describe('prefs when storage is unavailable', () => {
  it('the onboarding can be completed even if localStorage throws', async () => {
    stubStorage({ readThrows: true, writeThrows: true });
    writePref(PREF_KEYS.onboarded, null);
    renderApp('/', [fixtureCourse]);
    expect(screen.queryByRole('navigation', { name: /navigation principale/i })).toBeNull();
    await completeOnboarding();
    expect(await screen.findByRole('navigation', { name: /navigation principale/i })).toBeInTheDocument();
    expect(screen.getByRole('progressbar', { name: /objectif du jour/i })).toBeInTheDocument();
  });

  it('useTodayXp reflects XP gained after the baseline when localStorage throws', () => {
    stubStorage({ readThrows: true, writeThrows: true });
    writePref(PREF_KEYS.onboarded, '1');
    writePref(PREF_KEYS.daily, null); // the memory mirror outlives the previous test
    useLearner.setState({ ...createInitialState(), xp: 100 });
    renderApp('/', [fixtureCourse]);
    act(() => useLearner.setState({ xp: 125 }));
    expect(screen.getByRole('progressbar', { name: /objectif du jour/i })).toHaveAttribute('aria-valuenow', '25');
  });

  it('a failed write is not shadowed by an older readable value', () => {
    stubStorage({ readThrows: false, writeThrows: false });
    writePref(PREF_KEYS.theme, 'clair');
    stubStorage({ readThrows: false, writeThrows: true });
    localStorage.clear();
    writePref(PREF_KEYS.theme, 'sombre');
    expect(readPref(PREF_KEYS.theme)).toBe('sombre');
  });

  it('when storage works, its value wins', () => {
    stubStorage({ readThrows: false, writeThrows: false });
    writePref(PREF_KEYS.theme, 'clair');
    expect(readPref(PREF_KEYS.theme)).toBe('clair');
    localStorage.setItem(PREF_KEYS.theme, 'sombre');
    expect(readPref(PREF_KEYS.theme)).toBe('sombre');
  });
});
