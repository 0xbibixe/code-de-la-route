import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { HEART_REGEN_MS } from '../../src/engine/hearts';
import { createInitialState } from '../../src/engine/types';
import { useLearner } from '../../src/store';
import { CLOCK_TICK_MS, useDisplayHearts, useDisplayStreak, useNow } from '../../src/ui/hooks/learner';

const T0 = Date.parse('2026-12-16T10:00:00Z');

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval', 'setTimeout', 'clearTimeout', 'Date'] });
  vi.setSystemTime(T0);
  useLearner.setState(createInitialState());
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('display clock', () => {
  it('ticks every 30 s while the page is visible', () => {
    expect(CLOCK_TICK_MS).toBe(30_000);
    const { result } = renderHook(() => useNow());
    expect(result.current).toBe(T0);
    act(() => vi.advanceTimersByTime(CLOCK_TICK_MS));
    expect(result.current).toBe(T0 + CLOCK_TICK_MS);
  });

  it('stops ticking while hidden and catches up when visible again', () => {
    const { result } = renderHook(() => useNow());
    const visibility = vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('hidden');
    act(() => document.dispatchEvent(new Event('visibilitychange')));
    act(() => vi.advanceTimersByTime(5 * CLOCK_TICK_MS));
    expect(result.current).toBe(T0);
    visibility.mockReturnValue('visible');
    act(() => document.dispatchEvent(new Event('visibilitychange')));
    expect(result.current).toBe(T0 + 5 * CLOCK_TICK_MS);
    visibility.mockRestore();
  });

  it('a regenerated heart shows up without any store change', () => {
    useLearner.setState({ hearts: { count: 4, since: T0 - HEART_REGEN_MS + 10_000 } });
    const { result } = renderHook(() => useDisplayHearts());
    expect(result.current).toBe(4);
    act(() => vi.advanceTimersByTime(CLOCK_TICK_MS));
    expect(result.current).toBe(5);
  });

  it('the displayed streak drops to 0 when the day rolls over past the grace window', () => {
    // Last activity two days before T0's day with grace already used: a lapse at the next local midnight.
    vi.setSystemTime(Date.parse('2026-12-16T23:59:50Z'));
    useLearner.setState({
      streak: { count: 4, best: 4, lastDay: '2026-12-15', freezes: 0, graceUsedAt: Date.parse('2026-12-14T12:00:00Z') },
    });
    const { result } = renderHook(() => useDisplayStreak('UTC'));
    expect(result.current).toBe(4);
    act(() => vi.advanceTimersByTime(CLOCK_TICK_MS));
    expect(result.current).toBe(0);
  });
});
