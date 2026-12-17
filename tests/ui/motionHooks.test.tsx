import '@testing-library/jest-dom/vitest';
import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createInitialState } from '../../src/engine/types';
import { useLearner } from '../../src/store';
import { forgetSeen, useNewlyUnlocked, useReducedMotion, useRise } from '../../src/ui/motion/hooks';

afterEach(cleanup);
beforeEach(() => {
  forgetSeen();
  useLearner.setState(createInitialState());
});

describe('useRise', () => {
  it('does not fire on first sight, fires when the value goes up', () => {
    const { result, rerender } = renderHook(({ v }) => useRise('streak', v), { initialProps: { v: 2 } });
    expect(result.current).toBe(0);
    rerender({ v: 2 });
    expect(result.current).toBe(0);
    rerender({ v: 3 });
    expect(result.current).toBe(1);
    rerender({ v: 1 });
    expect(result.current).toBe(1);
  });

  it('remembers the last value across remounts (back from a lesson)', () => {
    const first = renderHook(() => useRise('xp', 10));
    first.unmount();
    const second = renderHook(() => useRise('xp', 25));
    expect(second.result.current).toBe(1);
  });
});

describe('useRise with several consumers', () => {
  it('fires for every component that shows the same value (header and home card)', () => {
    renderHook(() => useRise('streak', 1)).unmount();
    const both = renderHook(() => [useRise('streak', 2), useRise('streak', 2)]);
    expect(both.result.current).toEqual([1, 1]);
  });
});

describe('useNewlyUnlocked', () => {
  it('returns nothing on first load of a scope', () => {
    const { result } = renderHook(() => useNewlyUnlocked('c', ['a', 'b']));
    expect([...result.current]).toEqual([]);
  });

  it('returns ids unlocked since the previous visit of the same scope', () => {
    renderHook(() => useNewlyUnlocked('c', ['a'])).unmount();
    const { result } = renderHook(() => useNewlyUnlocked('c', ['a', 'b']));
    expect([...result.current]).toEqual(['b']);
  });

  it('keeps scopes apart', () => {
    renderHook(() => useNewlyUnlocked('c1', ['a'])).unmount();
    const { result } = renderHook(() => useNewlyUnlocked('c2', ['a', 'b']));
    expect([...result.current]).toEqual([]);
  });
});

describe('useReducedMotion', () => {
  it('follows the in-app setting', () => {
    const { result } = renderHook(() => useReducedMotion());
    expect(result.current).toBe(false);
    act(() => useLearner.setState((s) => ({ settings: { ...s.settings, reducedMotion: true } })));
    expect(result.current).toBe(true);
  });
});
