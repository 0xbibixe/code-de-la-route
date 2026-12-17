export type Box = 1 | 2 | 3 | 4 | 5;

const DAY_MS = 86_400_000;
/** Review interval in days for boxes 1..5. */
export const BOX_INTERVAL_DAYS: Readonly<Record<Box, number>> = { 1: 0, 2: 1, 3: 3, 4: 7, 5: 21 };

export function nextBox(box: Box, correct: boolean): Box {
  if (!correct) return 1;
  return Math.min(5, box + 1) as Box;
}

/** Descending comparison that also handles two Infinity values (Infinity - Infinity is NaN). */
const cmpDesc = (a: number, b: number): number => (a === b ? 0 : a > b ? -1 : 1);

/**
 * Ids due for review, in review priority: most overdue first (never seen counts as infinitely
 * overdue), then lowest box, then id, so the order is stable for equal inputs.
 */
export function dueQuestionIds(
  boxes: Record<string, Box>,
  lastSeen: Record<string, number>,
  now: number,
): string[] {
  return Object.entries(boxes)
    .map(([id, box]) => {
      const seen = lastSeen[id];
      const overdue = seen === undefined ? Infinity : now - seen - BOX_INTERVAL_DAYS[box] * DAY_MS;
      return { id, box, overdue };
    })
    .filter((d) => d.overdue >= 0)
    .sort((a, b) => cmpDesc(a.overdue, b.overdue) || a.box - b.box || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
    .map((d) => d.id);
}
