import { useCallback, useEffect, useState } from 'react';
import { CONTENT_SLUGS } from '../../content';
import type { Course, Question } from '../../content/schema';
import { buildExam, EXAM_QUESTION_COUNT, EXAM_SECONDS_PER_QUESTION } from '../../engine/exam';
import { useLearner } from '../../store/useLearner';
import { useCourses } from '../hooks/useCourses';
import { ExamPlayer } from '../player/ExamPlayer';
import { ExamResult } from '../player/ExamResult';
import { ExamReview } from '../player/ExamReview';
import { clearRun, newRun, readRun, resolveRun, writeRun, type ExamRun } from '../player/examRun';
import { useReducedMotion } from '../player/motion';
import { EXAM } from '../player/routes';
import { StateCard } from '../player/StateCard';
import type { ExamOutcome } from '../player/useExamSession';

type Setup = { kind: 'ready'; questions: Question[]; run: ExamRun } | { kind: 'short'; available: number };

const randomSeed = (): number => Math.floor(Math.random() * 0x7fffffff);

/** Resumes the saved exam when its questions still exist, otherwise draws and saves a new one. */
function prepare(courses: readonly Course[]): Setup {
  const pool = courses.flatMap((c) => c.lessons.flatMap((l) => l.questions));
  const saved = readRun();
  const resumed = saved ? resolveRun(saved, pool) : null;
  if (saved && resumed) return { kind: 'ready', questions: resumed, run: saved };
  if (saved) clearRun();
  const seed = randomSeed();
  const questions = buildExam(courses, Math.random, seed);
  if (questions.length < EXAM_QUESTION_COUNT) return { kind: 'short', available: pool.length };
  const seconds = useLearner.getState().settings.examSeconds ?? EXAM_SECONDS_PER_QUESTION;
  const run = newRun(questions, seed, seconds, Date.now());
  writeRun(run);
  return { kind: 'ready', questions, run };
}

/** Full-screen mock exam: loads the themes, then run, result and review of the missed questions. */
export default function ExamPlay() {
  const views = useCourses(CONTENT_SLUGS);
  const settled = !views.some((v) => v.status === 'pending');
  const [setup, setSetup] = useState<Setup | null>(null);
  const [outcome, setOutcome] = useState<ExamOutcome | null>(null);
  const [reviewing, setReviewing] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!settled || setup !== null) return;
    setSetup(prepare(views.flatMap((v) => (v.course ? [v.course] : []))));
  }, [settled, setup, views]);

  const retry = useCallback(() => {
    clearRun();
    setOutcome(null);
    setReviewing(false);
    setSetup(null);
    setAttempt((n) => n + 1);
  }, []);

  if (setup === null) {
    return (
      <StateCard title="Préparation de l’examen…" backTo={EXAM} backLabel="Retour">
        Un instant, les questions arrivent.
      </StateCard>
    );
  }
  if (setup.kind === 'short') {
    return (
      <StateCard title="Pas assez de questions" backTo={EXAM} backLabel="Retour">
        Un examen blanc demande {EXAM_QUESTION_COUNT} questions et le contenu en compte seulement {setup.available} pour l’instant.
      </StateCard>
    );
  }
  if (outcome && reviewing) return <ExamReview entries={outcome.entries} onBack={() => setReviewing(false)} />;
  if (outcome) {
    return <ExamResult outcome={outcome} reducedMotion={reduced} onReview={() => setReviewing(true)} onRetry={retry} />;
  }
  return <ExamPlayer key={attempt} questions={setup.questions} run={setup.run} onFinish={setOutcome} />;
}
