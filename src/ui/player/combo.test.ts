import { vi } from 'vitest';
import { describe, expect, it } from 'vitest';
import { COMBO_MILESTONES, isComboMilestone, nextCombo } from './combo';
import { vibrate } from './sound';

describe('combo', () => {
  it('counts consecutive right answers and resets on a wrong one', () => {
    expect(nextCombo(0, 'correct')).toBe(1);
    expect(nextCombo(4, 'correct')).toBe(5);
    expect(nextCombo(7, 'wrong')).toBe(0);
    expect(nextCombo(3, 'idle')).toBe(3);
  });

  it('flags the 3, 5 and 10 milestones only', () => {
    expect(COMBO_MILESTONES).toEqual([3, 5, 10]);
    expect([1, 2, 3, 4, 5, 9, 10, 11].filter(isComboMilestone)).toEqual([3, 5, 10]);
  });
});

describe('vibrate', () => {
  const setVibrate = (fn: unknown) => Object.defineProperty(navigator, 'vibrate', { value: fn, configurable: true, writable: true });

  it('does nothing when disabled or unsupported', () => {
    setVibrate(undefined);
    expect(vibrate('correct', true)).toBe(false);
    const spy = vi.fn(() => true);
    setVibrate(spy);
    expect(vibrate('correct', false)).toBe(false);
    expect(spy).not.toHaveBeenCalled();
  });

  it('requests a short pattern when enabled and swallows errors', () => {
    const spy = vi.fn(() => true);
    setVibrate(spy);
    expect(vibrate('wrong', true)).toBe(true);
    expect(spy).toHaveBeenCalledWith([18, 40, 18]);
    setVibrate(() => {
      throw new Error('blocked');
    });
    expect(vibrate('combo', true)).toBe(false);
  });
});
