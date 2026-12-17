import type { Course, Question } from '../content/schema';
import type { Box } from './srs';

function readiness(questions: readonly Question[], boxes: Record<string, Box>): number {
  if (questions.length === 0) return 0;
  const sum = questions.reduce((acc, q) => {
    const box = boxes[q.id];
    return acc + (box === undefined ? 0 : (box - 1) / 4);
  }, 0);
  return Math.round((100 * sum) / questions.length);
}

export const courseReadiness = (course: Course, boxes: Record<string, Box>): number =>
  readiness(
    course.lessons.flatMap((l) => l.questions),
    boxes,
  );
