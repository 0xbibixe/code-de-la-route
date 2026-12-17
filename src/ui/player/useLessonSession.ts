import { useCallback, useEffect, useRef, useState } from 'react';
import type { Course, Lesson, Question } from '../../content/schema';
import type { Answer } from '../../engine/grade';
import { regenHearts } from '../../engine/hearts';
import { currentStreak } from '../../engine/streak';
import { buildSession } from '../../engine/session';
import { localTz } from '../../lib/tz';
import { useLearner } from '../../store/useLearner';
import { markPassed } from '../hooks/learner';
import { advance, currentItem, isFinished, startQueue, type QueueItem, type QueueState } from './sessionQueue';
import { playBlip } from './sound';

export type Phase = 'answering' | 'checked' | 'done';
export type SheetKind = 'none' | 'quit' | 'hearts';

export interface SessionResult {
  xp: number;
  correct: number;
  total: number;
  hearts: number;
  streak: number;
  newAchievements: string[];
  /** Time between opening the lesson and its last answer. */
  elapsedMs: number;
  /** This session finished its course (theme) for the first time: the end-of-unit chest. */
  unitCompleted: boolean;
}

export interface SessionInput {
  /** When given, finishing its last remaining lesson marks the whole theme as finished. */
  course?: Course | null;
  lesson: Lesson;
  questions?: Question[];
  practice: boolean;
}

/** Session state machine: queue, check/continue, hearts sheet, completion and store updates. */
export function useLessonSession({ course, lesson, questions, practice }: SessionInput) {
  const store = useLearner;
  const startSession = useLearner((s) => s.startSession);
  const [queue, setQueue] = useState<QueueState>(() =>
    startQueue(questions ?? buildSession(lesson, store.getState().boxes, Math.random)),
  );
  const [phase, setPhase] = useState<Phase>('answering');
  const [pending, setPending] = useState<Answer | null>(null);
  const [correct, setCorrect] = useState<boolean | null>(null);
  // Starting with no hearts: suggest practice mode once (non-blocking).
  const startsEmpty = useRef(!practice && regenHearts(store.getState().hearts, Date.now()).count === 0);
  const [sheet, setSheet] = useState<SheetKind>(startsEmpty.current ? 'hearts' : 'none');
  const [practiceMode, setPracticeMode] = useState(practice);
  const [result, setResult] = useState<SessionResult | null>(null);
  const started = useRef(false);
  const heartsAsked = useRef(startsEmpty.current);
  const openedAt = useRef(Date.now());

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    startSession();
    store.getState().regen();
  }, [startSession, store]);

  const item: QueueItem | undefined = currentItem(queue);

  const check = useCallback(() => {
    if (!item || pending === null || phase !== 'answering') return;
    const s = store.getState();
    const ok = s.answerQuestion(item.question, pending, Date.now(), practiceMode);
    playBlip(ok ? 'correct' : 'wrong', s.settings.sound);
    setCorrect(ok);
    setPhase('checked');
    const heartsLeft = store.getState().hearts.count;
    if (!ok && heartsLeft === 0 && !practiceMode && !heartsAsked.current) {
      heartsAsked.current = true;
      setSheet('hearts');
    }
  }, [item, pending, phase, practiceMode, store]);

  const finish = useCallback(
    (q: QueueState) => {
      const before = new Set(store.getState().achievements);
      const now = Date.now();
      const courseWasPassed = course ? store.getState().coursePassed[course.slug] !== undefined : false;
      const xp = store
        .getState()
        .completeLesson({ lessonId: lesson.id, correct: q.correct, total: q.total, practice: practiceMode }, now);
      let unitCompleted = false;
      if (course && !practiceMode) {
        const doneNow = store.getState().lessonDone;
        if (course.lessons.every((l) => doneNow[l.id] !== undefined)) {
          markPassed(course.slug);
          unitCompleted = !courseWasPassed;
        }
      }
      const after = store.getState();
      playBlip('done', after.settings.sound);
      setResult({
        xp,
        correct: q.correct,
        total: q.total,
        hearts: after.hearts.count,
        streak: currentStreak(after.streak, now, localTz()),
        newAchievements: after.achievements.filter((id) => !before.has(id)),
        elapsedMs: now - openedAt.current,
        unitCompleted,
      });
      setPhase('done');
    },
    [course, lesson.id, practiceMode, store],
  );

  const next = useCallback(() => {
    if (phase !== 'checked' || correct === null) return;
    const q = advance(queue, correct);
    setPending(null);
    setCorrect(null);
    if (isFinished(q)) {
      setQueue(q);
      finish(q);
      return;
    }
    setQueue(q);
    setPhase('answering');
  }, [phase, correct, queue, finish]);

  return {
    queue,
    item,
    phase,
    pending,
    setPending,
    correct,
    sheet,
    setSheet,
    practiceMode,
    enablePractice: () => {
      setPracticeMode(true);
      setSheet('none');
    },
    result,
    check,
    next,
  };
}
