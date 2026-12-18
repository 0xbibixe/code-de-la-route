import type { Question } from '../../content/schema';
import type { Answer } from '../../engine/grade';
import { letter } from './questionToSpeech';

export interface AnswerRecap {
  /** Exam letters of what was picked: "A, C". */
  letters: string;
  /** Split only: the statements answered wrong, with the right value. */
  wrongLines: string[];
}

const ouiNon = (v: boolean): string => (v ? 'OUI' : 'NON');

/**
 * Compact recap of a given answer in exam letters (A, B, C...). A true/false question reads
 * Vrai = A, Faux = B; a split question reads Oui = A / Non = B for line 1, C / D for line 2.
 * Null for orderings and matches, which have no lettered choices.
 */
export function answerRecap(q: Question, a: Answer | null): AnswerRecap | null {
  if (a === null) return null;
  switch (q.type) {
    case 'mcq':
    case 'blank':
      return typeof a === 'number' ? { letters: letter(a), wrongLines: [] } : null;
    case 'multi':
      return Array.isArray(a) && a.every((i) => typeof i === 'number')
        ? { letters: [...(a as number[])].sort((x, y) => x - y).map(letter).join(', '), wrongLines: [] }
        : null;
    case 'truefalse':
      return typeof a === 'boolean' ? { letters: a ? 'A' : 'B', wrongLines: [] } : null;
    case 'split': {
      if (!Array.isArray(a) || a.length !== q.parts.length) return null;
      const given = a as boolean[];
      return {
        letters: given.map((v, i) => letter(i * 2 + (v ? 0 : 1))).join(', '),
        wrongLines: q.parts.flatMap((p, i) =>
          given[i] === p.answer
            ? []
            : [`Affirmation ${i + 1} (« ${p.text} ») : la bonne réponse est ${ouiNon(p.answer)}`],
        ),
      };
    }
    case 'order':
    case 'match':
      return null;
  }
}
