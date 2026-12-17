import { useCallback, useRef, useState } from 'react';
import type { Question } from '../../content/schema';
import { gradeExam, type ExamEntry, type ExamGrade } from '../../engine/exam';
import type { Answer } from '../../engine/grade';
import { useLearner } from '../../store/useLearner';
import { clearRun, writeRun, type ExamRun } from './examRun';
import { playBlip } from './sound';

export interface ExamOutcome {
  grade: ExamGrade;
  entries: ExamEntry[];
  xp: number;
  newAchievements: string[];
  secondsPerQuestion: number;
}

export interface ExamSessionInput {
  questions: readonly Question[];
  run: ExamRun;
}

/** Records the finished exam in the store (history, XP, streak, review) and drops the saved run. */
function finishExam(questions: readonly Question[], answers: readonly (Answer | null)[], run: ExamRun): ExamOutcome {
  const store = useLearner.getState();
  const before = new Set(store.achievements);
  const entries = questions.map((question, i) => ({ question, answer: answers[i] ?? null }));
  const grade = gradeExam(entries);
  const xp = store.completeExam(grade, Date.now(), undefined, run.secondsPerQuestion);
  clearRun();
  const after = useLearner.getState();
  playBlip('done', after.settings.sound);
  return {
    grade,
    entries,
    xp,
    newAchievements: after.achievements.filter((id) => !before.has(id)),
    secondsPerQuestion: run.secondsPerQuestion,
  };
}

/**
 * Exam state machine: one answer per question, no correction, no way back. Every answer is saved
 * (resume after a closed app); the last one grades the exam and updates the learner store.
 */
export function useExamSession({ questions, run }: ExamSessionInput) {
  const [answers, setAnswers] = useState<(Answer | null)[]>(run.answers);
  const [outcome, setOutcome] = useState<ExamOutcome | null>(null);
  const answersRef = useRef(answers);
  const pendingRef = useRef<Answer | null>(null);
  const [pending, setPendingState] = useState<Answer | null>(null);

  const setPending = useCallback((a: Answer | null) => {
    pendingRef.current = a;
    setPendingState(a);
  }, []);

  /** Validates `given` for the current question; a second call in the same tick is ignored. */
  const commit = useCallback(
    (given: Answer | null) => {
      const current = answersRef.current;
      if (current.length >= questions.length) return;
      const next = [...current, given];
      answersRef.current = next;
      setAnswers(next);
      setPending(null);
      if (next.length < questions.length) writeRun({ ...run, answers: next });
      else setOutcome(finishExam(questions, next, run));
    },
    [questions, run, setPending],
  );

  const validate = useCallback(() => {
    if (pendingRef.current !== null) commit(pendingRef.current);
  }, [commit]);
  /** Time is up: whatever is ticked counts, nothing ticked is a fault. */
  const expire = useCallback(() => commit(pendingRef.current), [commit]);

  const index = answers.length;
  return {
    index,
    total: questions.length,
    question: questions[index],
    pending,
    setPending,
    validate,
    expire,
    outcome,
  };
}
