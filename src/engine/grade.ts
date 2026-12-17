import type { Question } from '../content/schema';

export type Answer = number | boolean | string[] | Record<string, string>;

const isPlainRecord = (a: Answer): a is Record<string, string> =>
  typeof a === 'object' && a !== null && !Array.isArray(a);

export function gradeAnswer(q: Question, a: Answer): boolean {
  switch (q.type) {
    case 'mcq':
    case 'blank':
      return typeof a === 'number' && a === q.answerIndex;
    case 'truefalse':
      return typeof a === 'boolean' && a === q.answer;
    case 'order':
      return (
        Array.isArray(a) && a.length === q.items.length && a.every((item, i) => item === q.items[i])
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
