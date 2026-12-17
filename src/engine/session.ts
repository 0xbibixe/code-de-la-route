import type { Lesson, Question } from '../content/schema';
import type { Box } from './srs';

/** Upper bound on questions per lesson session. Each question is asked at most once. */
export const SESSION_SIZE = 10;

/**
 * Pick up to SESSION_SIZE distinct questions: unseen first, then lowest box, ties broken by rng.
 * A lesson with fewer questions yields all of them; a question is never repeated.
 */
export function selectQuestions(
  lesson: Lesson,
  boxes: Record<string, Box>,
  rng: () => number,
): Question[] {
  if (lesson.questions.length === 0) return [];
  const ranked = lesson.questions
    .map((q) => ({ q, box: boxes[q.id] ?? 0, tie: rng() }))
    .sort((a, b) => a.box - b.box || a.tie - b.tie)
    .map((r) => r.q);
  return ranked.slice(0, SESSION_SIZE);
}

/** Reorder: never the same id twice in a row, alternate types when possible. */
export function arrange(pool: readonly Question[]): Question[] {
  const remaining = [...pool];
  const out: Question[] = [];
  while (remaining.length > 0) {
    const prev = out[out.length - 1];
    const count = (id: string) => remaining.filter((r) => r.id === id).length;
    const candidates = remaining
      .map((q, index) => ({ q, index }))
      .filter(({ q }) => q.id !== prev?.id);
    const pickable = candidates.length > 0 ? candidates : remaining.map((q, index) => ({ q, index }));
    const best = pickable.reduce((a, b) => {
      const ca = count(a.q.id);
      const cb = count(b.q.id);
      if (ca !== cb) return ca > cb ? a : b; // use up repeated ids early, avoids dead ends
      const ta = a.q.type !== prev?.type;
      const tb = b.q.type !== prev?.type;
      if (ta !== tb) return ta ? a : b;
      const na = remaining.filter((r) => r.type === a.q.type).length;
      const nb = remaining.filter((r) => r.type === b.q.type).length;
      if (na !== nb) return na > nb ? a : b; // drain the most common type first
      return a.index <= b.index ? a : b;
    });
    out.push(best.q);
    remaining.splice(best.index, 1);
  }
  return out;
}

export function buildSession(
  lesson: Lesson,
  boxes: Record<string, Box>,
  rng: () => number,
): Question[] {
  return arrange(selectQuestions(lesson, boxes, rng));
}
