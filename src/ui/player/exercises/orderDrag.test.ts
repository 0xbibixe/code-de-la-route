import { describe, expect, it } from 'vitest';
import { dropIndex, insertAt, isDrag, moveItem } from './orderDrag';

describe('orderDrag', () => {
  it('moveItem reorders without mutating and clamps the target', () => {
    const list = ['a', 'b', 'c', 'd'] as const;
    expect(moveItem(list, 0, 2)).toEqual(['b', 'c', 'a', 'd']);
    expect(moveItem(list, 3, 0)).toEqual(['d', 'a', 'b', 'c']);
    expect(moveItem(list, 1, 99)).toEqual(['a', 'c', 'd', 'b']);
    expect(moveItem(list, 9, 0)).toEqual(['a', 'b', 'c', 'd']);
    expect(list).toEqual(['a', 'b', 'c', 'd']);
  });

  it('insertAt inserts and clamps', () => {
    expect(insertAt([1, 2], 9, 1)).toEqual([1, 9, 2]);
    expect(insertAt([1, 2], 9, -4)).toEqual([9, 1, 2]);
    expect(insertAt([1, 2], 9, 50)).toEqual([1, 2, 9]);
  });

  it('dropIndex counts the slot centres above the pointer', () => {
    expect(dropIndex([10, 50, 90], 5)).toBe(0);
    expect(dropIndex([10, 50, 90], 60)).toBe(2);
    expect(dropIndex([10, 50, 90], 500)).toBe(3);
    expect(dropIndex([], 10)).toBe(0);
  });

  it('isDrag needs a few pixels of travel', () => {
    expect(isDrag(2, 3)).toBe(false);
    expect(isDrag(0, 12)).toBe(true);
  });
});
