/** Pure helpers for the "order" exercise (drag and keyboard reordering). Never mutate their input. */

/** Pointer travel (px) before a press becomes a drag; below it the press stays a tap. */
export const DRAG_THRESHOLD = 8;

/** New list with the item at `from` moved to position `to` (both clamped into range). */
export function moveItem<T>(list: readonly T[], from: number, to: number): T[] {
  if (from < 0 || from >= list.length) return [...list];
  const target = Math.max(0, Math.min(list.length - 1, to));
  const rest = list.filter((_, i) => i !== from);
  return [...rest.slice(0, target), list[from] as T, ...rest.slice(target)];
}

/** New list with `item` inserted at `at` (clamped into range). */
export function insertAt<T>(list: readonly T[], item: T, at: number): T[] {
  const target = Math.max(0, Math.min(list.length, at));
  return [...list.slice(0, target), item, ...list.slice(target)];
}

/** Drop slot for a pointer at `y`: how many slot centres lie above it. */
export function dropIndex(centersY: readonly number[], y: number): number {
  return centersY.filter((c) => c < y).length;
}

/** True once the pointer has travelled far enough to count as a drag. */
export function isDrag(dx: number, dy: number): boolean {
  return Math.hypot(dx, dy) > DRAG_THRESHOLD;
}
