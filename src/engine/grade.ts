import type { Question } from '../content/schema';

/**
 * multi answers are the ticked choice indexes (any order); order answers are item texts;
 * split answers are one Oui (true) / Non (false) per statement, in order.
 */
export type Answer = number | boolean | number[] | string[] | boolean[] | Record<string, string>;

const isPlainRecord = (a: Answer): a is Record<string, string> =>
  typeof a === 'object' && a !== null && !Array.isArray(a);

const isIndexList = (a: Answer): a is number[] => Array.isArray(a) && a.every((x) => typeof x === 'number');

/** Exact set equality, order ignored: a partial or over-ticked answer is wrong. */
const sameSet = (given: readonly number[], expected: readonly number[]): boolean => {
  const set = new Set(given);
  return set.size === given.length && set.size === expected.length && expected.every((i) => set.has(i));
};

export function gradeAnswer(q: Question, a: Answer): boolean {
  switch (q.type) {
    case 'mcq':
    case 'blank':
      return typeof a === 'number' && a === q.answerIndex;
    case 'multi':
      return isIndexList(a) && sameSet(a, q.answerIndexes);
    case 'truefalse':
      return typeof a === 'boolean' && a === q.answer;
    case 'order':
      return (
        Array.isArray(a) && a.length === q.items.length && a.every((item, i) => item === q.items[i])
      );
    case 'split':
      return (
        Array.isArray(a) &&
        a.length === q.parts.length &&
        a.every((v, i) => typeof v === 'boolean' && v === q.parts[i]?.answer)
      );
    case 'match': {
      if (!isPlainRecord(a)) return false;
      if (Object.keys(a).length !== q.pairs.length) return false;
      return q.pairs.every((p) => a[p.left] === p.right);
    }
    default: {
      const unreachable: never = q;
      void unreachable;
      return false;
    }
  }
}
