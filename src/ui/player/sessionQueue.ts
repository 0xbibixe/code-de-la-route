import type { Question } from '../../content/schema';

/** A question is never asked twice in a lesson, so a miss is not re-queued. */
export const MAX_REQUEUES = 0;

export interface QueueItem {
  readonly key: string;
  readonly question: Question;
  readonly retry: boolean;
}

export interface QueueState {
  readonly items: readonly QueueItem[];
  readonly index: number;
  /** First-attempt correct answers only. */
  readonly correct: number;
  /** First attempts answered so far. */
  readonly answered: number;
  /** Number of first-attempt questions in the session. */
  readonly total: number;
  readonly requeues: number;
}

export function startQueue(questions: readonly Question[]): QueueState {
  return {
    items: questions.map((question, i) => ({ key: `q${i}`, question, retry: false })),
    index: 0,
    correct: 0,
    answered: 0,
    total: questions.length,
    requeues: 0,
  };
}

export const currentItem = (s: QueueState): QueueItem | undefined => s.items[s.index];
export const isFinished = (s: QueueState): boolean => s.index >= s.items.length;

/** Record the verdict for the current item and move on; a missed question is not asked again (MAX_REQUEUES is 0). */
export function advance(s: QueueState, wasCorrect: boolean): QueueState {
  const item = currentItem(s);
  if (!item) return s;
  const requeue = !wasCorrect && !item.retry && s.requeues < MAX_REQUEUES;
  return {
    ...s,
    items: requeue
      ? [...s.items, { key: `${item.key}-retry`, question: item.question, retry: true }]
      : s.items,
    index: s.index + 1,
    correct: s.correct + (!item.retry && wasCorrect ? 1 : 0),
    answered: s.answered + (item.retry ? 0 : 1),
    requeues: s.requeues + (requeue ? 1 : 0),
  };
}
