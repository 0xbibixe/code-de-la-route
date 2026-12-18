import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import type { Course, Lesson, Question } from '../../content/schema';
import { HEARTS_MAX } from '../../engine/hearts';
import { currentStreak } from '../../engine/streak';
import { localTz, useDisplayHearts } from '../hooks/learner';
import { useLearner } from '../../store/useLearner';
import { coursePath, HOME } from './routes';
import { COMBO_MIN, isComboMilestone, nextCombo } from './combo';
import { StateCard } from './StateCard';
import { answerRecap } from './answerRecap';
import { correctAnswerText, ExerciseFrame } from './ExerciseFrame';
import { FeedbackBar } from './FeedbackBar';
import { useReducedMotion } from './motion';
import styles from './player.module.css';
import { ResultScreen } from './ResultScreen';
import { Sheet } from './Sheet';
import { useLessonSession } from './useLessonSession';
import { playBlip, vibrate } from './sound';
import { useSessionKeys } from './useSessionKeys';

export interface LessonPlayerProps {
  course: Course | null;
  lesson: Lesson;
  /** Fixed question list (review sessions, tests). Default: built from the lesson and the Leitner boxes. */
  questions?: Question[];
  practice?: boolean;
  backTo?: string;
}

/** Counts drops of `count` (each drop replays the heart shake through a React key). */
function useLosses(count: number): number {
  const prev = useRef(count);
  const [losses, setLosses] = useState(0);
  useLayoutEffect(() => {
    if (count < prev.current) setLosses((n) => n + 1);
    prev.current = count;
  }, [count]);
  return losses;
}

/** Streak of right answers; each question counts once, when its verdict appears. */
function useCombo(verdict: 'idle' | 'correct' | 'wrong', questionKey: string): number {
  const [combo, setCombo] = useState(0);
  const counted = useRef<string | null>(null);
  useEffect(() => {
    if (verdict === 'idle' || counted.current === questionKey) return;
    counted.current = questionKey;
    setCombo((c) => nextCombo(c, verdict));
  }, [verdict, questionKey]);
  return combo;
}

function ComboChip({ combo, burst, animate }: { combo: number; burst: boolean; animate: boolean }) {
  return (
    <span
      className={styles.comboChip}
      role="img"
      aria-label={`${combo} bonnes réponses d’affilée`}
      data-testid="combo-header"
      data-burst={burst || undefined}
    >
      <span key={combo} className={animate ? 'pa-anim-pop' : undefined} aria-hidden="true">
        <svg viewBox="0 0 24 24" width="20" height="20" focusable="false">
          <path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z" fill="currentColor" />
        </svg>
      </span>
      <span aria-hidden="true">{combo}</span>
    </span>
  );
}

function Hearts({ count, animate }: { count: number; animate: boolean }) {
  const losses = useLosses(count);
  const shake = animate && losses > 0;
  return (
    <span className={styles.hearts} role="img" aria-label={`Cœurs restants : ${count} sur ${HEARTS_MAX}`}>
      <span
        key={losses}
        className={shake ? `${styles.heartIcon} pa-anim-shake` : styles.heartIcon}
        data-testid="hearts-icon"
        data-loss={shake || undefined}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
          <path
            d="M12 21s-7.5-4.6-9.4-9.2C1.2 8.4 3 5 6.4 5c2 0 3.6 1.1 5.6 3.2C14 6.1 15.6 5 17.6 5 21 5 22.8 8.4 21.4 11.8 19.5 16.4 12 21 12 21z"
            fill={count > 0 ? 'var(--color-danger, #b91c1c)' : 'none'}
            stroke="var(--color-danger, #b91c1c)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span aria-hidden="true">{count}</span>
    </span>
  );
}

function Session(props: LessonPlayerProps & { onRetry: () => void }) {
  const { lesson, course } = props;
  const backTo = props.backTo ?? (course ? coursePath(course.slug) : HOME);
  const reduced = useReducedMotion();
  const hearts = useDisplayHearts();
  const [streakBefore] = useState(() => currentStreak(useLearner.getState().streak, Date.now(), localTz()));
  const s = useLessonSession({ course, lesson, questions: props.questions, practice: props.practice ?? false });
  const soundOn = useLearner((st) => st.settings.sound);
  const verdictNow = s.phase === 'checked' ? (s.correct ? 'correct' : 'wrong') : 'idle';
  const combo = useCombo(verdictNow, s.item?.key ?? '');
  const milestone = verdictNow === 'correct' && isComboMilestone(combo);
  const cueKey = verdictNow === 'idle' ? null : s.item?.key ?? null;
  useEffect(() => {
    if (cueKey === null || verdictNow === 'idle') return;
    vibrate(milestone ? 'combo' : verdictNow, soundOn && !reduced);
    if (milestone) playBlip('combo', soundOn);
    // One cue per question verdict (cueKey), not on every re-render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cueKey]);
  useSessionKeys({
    phase: s.phase,
    canCheck: s.pending !== null,
    sheet: s.sheet,
    check: s.check,
    next: s.next,
    setSheet: s.setSheet,
  });

  if (s.phase === 'done' && s.result) {
    return (
      <ResultScreen
        {...s.result}
        streakBefore={streakBefore}
        practice={s.practiceMode}
        backTo={backTo}
        onRetry={props.onRetry}
        reducedMotion={reduced}
      />
    );
  }
  if (!s.item) {
    return (
      <StateCard title="Aucune question pour l’instant" backTo={backTo}>
        Cette leçon ne contient pas encore de questions.
      </StateCard>
    );
  }
  const checked = s.phase === 'checked';
  const verdict = !checked ? 'idle' : s.correct ? 'correct' : 'wrong';
  const done = s.queue.index + (checked ? 1 : 0);

  return (
    <div className={styles.player} data-testid="lesson-player" data-practice={s.practiceMode || undefined}>
      <header className={styles.top}>
        <button type="button" className={styles.close} aria-label="Quitter la leçon" onClick={() => s.setSheet('quit')}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </svg>
        </button>
        <div
          className={styles.track}
          role="progressbar"
          aria-label="Progression de la leçon"
          aria-valuemin={0}
          aria-valuemax={s.queue.items.length}
          aria-valuenow={done}
        >
          <div className={`${styles.fill} pa-progress-fill`} style={{ width: `${(done / s.queue.items.length) * 100}%` }}>
            {done > 0 && !reduced ? (
              <span key={done} className={`${styles.shine} pa-anim-shine`} style={{ '--pa-shine-distance': '600%' } as CSSProperties} />
            ) : null}
          </div>
        </div>
        {s.practiceMode ? <span className={styles.practiceTag}>Entraînement</span> : null}
        {combo >= COMBO_MIN ? <ComboChip combo={combo} burst={milestone} animate={!reduced} /> : null}
        <Hearts count={hearts} animate={!reduced} />
      </header>
      <main className={styles.stage}>
        <h1 className={styles.srOnly}>{lesson.title}</h1>
        <ExerciseFrame key={s.item.key} question={s.item.question} disabled={checked} onAnswer={s.setPending} />
      </main>
      <FeedbackBar
        verdict={verdict}
        explanation={s.item.question.explanation}
        correctText={correctAnswerText(s.item.question)}
        recap={checked ? answerRecap(s.item.question, s.pending) : null}
        source={s.item.question.source}
        combo={combo}
        milestone={milestone}
        canCheck={s.pending !== null}
        animate={!reduced}
        onCheck={s.check}
        onContinue={s.next}
      />
      {s.sheet === 'quit' ? (
        <Sheet
          title="Quitter la leçon ?"
          mood="sad"
          onDismiss={() => s.setSheet('none')}
          actions={
            <>
              <button type="button" className={styles.primary} onClick={() => s.setSheet('none')}>Rester</button>
              <Link to={backTo} className={`${styles.secondary} ${styles.danger}`}>Quitter</Link>
            </>
          }
        >
          <p>Tu perds ta progression de cette leçon.</p>
        </Sheet>
      ) : null}
      {s.sheet === 'hearts' ? (
        <Sheet
          title="Plus de cœurs : passe en mode entraînement"
          mood="thinking"
          actions={
            <>
              <button type="button" className={styles.primary} onClick={s.enablePractice}>Passer en mode entraînement</button>
              <button type="button" className={styles.secondary} onClick={() => s.setSheet('none')}>Continuer quand même</button>
            </>
          }
        >
          <p>Tu peux t’entraîner sans cœurs : pas d’XP, mais chaque série de 5 bonnes réponses te rend un cœur.</p>
        </Sheet>
      ) : null}
    </div>
  );
}

export function LessonPlayer(props: LessonPlayerProps) {
  const [attempt, setAttempt] = useState(0);
  return <Session key={attempt} {...props} onRetry={() => setAttempt((n) => n + 1)} />;
}
