import { useEffect, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { EXAM_PASS_SCORE } from '../../engine/exam';
import { ExerciseFrame } from './ExerciseFrame';
import { EXAM } from './routes';
import { clearRun } from './examRun';
import styles from './player.module.css';
import examStyles from './exam.module.css';
import { useReducedMotion } from './motion';
import { Sheet } from './Sheet';
import { type ExamSessionInput, useExamSession, type ExamOutcome } from './useExamSession';
import { timerAnnouncement, useQuestionTimer } from './useQuestionTimer';
import { useSessionKeys } from './useSessionKeys';
import type { SheetKind } from './useLessonSession';

export interface ExamPlayerProps extends ExamSessionInput {
  onFinish: (outcome: ExamOutcome) => void;
}

const LOW_SECONDS = 10;

function TimerStrip({ seconds, remainingMs }: { seconds: number; remainingMs: number }) {
  const reduced = useReducedMotion();
  const left = Math.max(0, Math.ceil(remainingMs / 1000));
  const low = left <= LOW_SECONDS;
  const track = reduced ? { transition: 'none' } : undefined;
  return (
    <div className={examStyles.timer} aria-hidden="true" data-testid="exam-timer">
      <div className={examStyles.timerTrack}>
        <div
          className={examStyles.timerFill}
          data-low={low}
          style={{ ...track, width: `${Math.min(100, (remainingMs / (seconds * 1000)) * 100)}%` } as CSSProperties}
        />
      </div>
      <span className={examStyles.timerText} data-low={low}>{left} s</span>
    </div>
  );
}

/**
 * Full-screen exam run. Like the real exam: validate, move on; no correction, no hearts, no way
 * back. The timer, when enabled, validates what is ticked when it reaches zero.
 */
export function ExamPlayer({ questions, run, onFinish }: ExamPlayerProps) {
  const s = useExamSession({ questions, run });
  const [sheet, setSheet] = useState<SheetKind>('none');
  const seconds = run.secondsPerQuestion;
  const remaining = useQuestionTimer(seconds, s.index, s.expire, sheet !== 'none');
  useSessionKeys({
    phase: 'answering',
    canCheck: s.pending !== null,
    sheet,
    check: s.validate,
    next: () => undefined,
    setSheet,
  });

  const { outcome } = s;
  useEffect(() => {
    if (outcome) onFinish(outcome);
  }, [outcome, onFinish]);

  const q = s.question;
  if (outcome || !q) return null;
  const shown = s.index + 1;
  const announcement = remaining === null ? '' : timerAnnouncement(remaining, seconds);

  return (
    <div className={`${styles.player} ${examStyles.root}`} data-testid="exam-player">
      <header className={styles.top}>
        <button type="button" className={styles.close} aria-label="Quitter l’examen blanc" onClick={() => setSheet('quit')}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </svg>
        </button>
        <div
          className={styles.track}
          role="progressbar"
          aria-label="Progression de l’examen blanc"
          aria-valuemin={0}
          aria-valuemax={s.total}
          aria-valuenow={s.index}
          aria-valuetext={`Question ${shown} sur ${s.total}`}
        >
          <div className={`${styles.fill} pa-progress-fill`} style={{ width: `${(s.index / s.total) * 100}%` }} />
        </div>
        <span className={examStyles.count} aria-hidden="true">{shown}/{s.total}</span>
      </header>
      {remaining !== null ? <TimerStrip seconds={seconds} remainingMs={remaining} /> : null}
      <p className={styles.srOnly} role="status" aria-live="polite" data-testid="exam-announce">{announcement}</p>
      <main className={styles.stage}>
        <h1 className={styles.srOnly}>
          Examen blanc, question {shown} sur {s.total}
        </h1>
        <ExerciseFrame key={q.id} question={q} disabled={false} onAnswer={s.setPending} />
      </main>
      <footer className={styles.bar}>
        <div className={examStyles.validate}>
          <button type="button" className={styles.primary} disabled={s.pending === null} onClick={s.validate}>
            Valider
          </button>
        </div>
      </footer>
      {sheet === 'quit' ? (
        <Sheet
          title="Quitter l’examen blanc ?"
          actions={
            <>
              <button type="button" className={styles.primary} onClick={() => setSheet('none')}>Rester</button>
              <Link to={EXAM} className={styles.secondary}>Quitter et reprendre plus tard</Link>
              <Link to={EXAM} className={styles.secondary} onClick={clearRun}>Abandonner cet examen</Link>
            </>
          }
        >
          <p>
            Vos réponses sont gardées : vous pourrez reprendre à la question {shown}. Le chrono, lui, ne s’arrête pas
            pendant que cette fenêtre est ouverte. Il faut {EXAM_PASS_SCORE} bonnes réponses pour réussir.
          </p>
        </Sheet>
      ) : null}
    </div>
  );
}
