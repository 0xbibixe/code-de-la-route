import type { Box } from './srs';

export interface ReviewMaps {
  readonly boxes: Readonly<Record<string, Box>>;
  readonly lastSeen: Readonly<Record<string, number>>;
}

const pick = <T,>(m: Readonly<Record<string, T>>, keep: (id: string) => boolean): Record<string, T> =>
  Object.fromEntries(Object.entries(m).filter(([id]) => keep(id)));

/**
 * Review maps without the ids `keep` rejects (questions no longer in the content), or null when
 * nothing would be removed so callers can skip a store write. Inputs are never mutated.
 */
export function pruneIds(s: ReviewMaps, keep: (id: string) => boolean): { boxes: Record<string, Box>; lastSeen: Record<string, number> } | null {
  const ids = [...Object.keys(s.boxes), ...Object.keys(s.lastSeen)];
  if (ids.every(keep)) return null;
  return { boxes: pick(s.boxes, keep), lastSeen: pick(s.lastSeen, keep) };
}
