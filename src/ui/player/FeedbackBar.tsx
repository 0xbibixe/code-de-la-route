import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import type { Source } from '../../content/schema';
import { Mascot } from '../components/Mascot';
import type { AnswerRecap } from './answerRecap';
import { COMBO_MIN } from './combo';
import { frenchDate } from './examFormat';
import styles from './player.module.css';

export type Verdict = 'idle' | 'correct' | 'wrong';

export interface FeedbackBarProps {
  verdict: Verdict;
  explanation: string;
  correctText: string;
  /** What was answered, in exam letters, plus the wrong lines of a split question. */
  recap?: AnswerRecap | null;
  /** Where the rule was read (shown under the explanation). */
  source?: Source;
  /** Consecutive right answers including this one (a flame chip shows from 3). */
  combo?: number;
  /** True when `combo` just hit a milestone (3, 5, 10): sparkles. */
  milestone?: boolean;
  canCheck: boolean;
  animate: boolean;
  onCheck: () => void;
  onContinue: () => void;
}

const TITLES = { correct: 'Bonne réponse !', wrong: 'Mauvaise réponse' } as const;

/** A "Continuer" tap this soon after the verdict is the second half of a double tap on "Valider". */
export const CONTINUE_GUARD_MS = 300;

/**
 * Double-tap guard: clicks within CONTINUE_GUARD_MS of the verdict are ignored, so the explanation
 * cannot be skipped by accident. `armed` also drives aria-disabled for that short window.
 */
function useContinueGuard(showVerdict: boolean, onContinue: () => void) {
  const shownAt = useRef(0);
  const [armed, setArmed] = useState(true);
  useEffect(() => {
    if (!showVerdict) return undefined;
    shownAt.current = Date.now();
    setArmed(false);
    const timer = setTimeout(() => setArmed(true), CONTINUE_GUARD_MS);
    return () => clearTimeout(timer);
  }, [showVerdict]);
  const onClick = () => {
    if (Date.now() - shownAt.current < CONTINUE_GUARD_MS) return;
    onContinue();
  };
  return { armed, onClick };
}

function Sparks() {
  return (
    <span className={styles.sparks} aria-hidden="true" data-testid="combo-sparks">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <i key={i} style={{ '--a': `${i * 60}deg` } as CSSProperties} />
      ))}
    </span>
  );
}

function Combo({ n, milestone, animate }: { n: number; milestone: boolean; animate: boolean }) {
  return (
    <p className={styles.combo} data-milestone={milestone || undefined} data-testid="combo-chip">
      <span className={animate && milestone ? `${styles.comboFlame} pa-anim-pop` : styles.comboFlame} aria-hidden="true">
        <svg viewBox="0 0 24 24" width="18" height="18" focusable="false">
          <path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z" fill="currentColor" />
        </svg>
        {milestone ? <Sparks /> : null}
      </span>
      {n} bonnes réponses d’affilée
    </p>
  );
}

function Glyph({ ok }: { ok: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
      <path
        d={ok ? 'M5 12.5l4.5 4.5L19 7.5' : 'M6 6l12 12M18 6L6 18'}
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Bottom bar: "Valider" while answering, verdict + explanation + "Continuer" after.
 * The polite live region is persistent (never re-keyed) so the verdict is announced when it
 * fills in; "Continuer" also describes itself with the verdict text for the focus jump.
 */
export function FeedbackBar(p: FeedbackBarProps) {
  const continueRef = useRef<HTMLButtonElement>(null);
  const textId = useId();
  const showVerdict = p.verdict !== 'idle';
  const guard = useContinueGuard(showVerdict, p.onContinue);
  useEffect(() => {
    if (showVerdict) continueRef.current?.focus();
  }, [showVerdict]);

  return (
    <footer className={styles.bar} data-testid="feedback-bar" data-state={p.verdict}>
      <div className={styles.barInner}>
        {/* Height-capped on small screens (long match solutions): focusable so it scrolls by keyboard. */}
        <div
          className={styles.verdict}
          role="status"
          aria-live="polite"
          aria-atomic="true"
          aria-label={showVerdict ? 'Correction' : undefined}
          tabIndex={showVerdict ? 0 : undefined}
          data-testid="feedback-live"
        >
          {showVerdict ? (
            // Same gentle entrance for both verdicts: the soft shake belongs to the heart, never to this text.
            <div key={p.verdict} className={p.animate ? `${styles.verdictRow} pa-anim-feedback-in` : styles.verdictRow}>
              <span
                className={p.animate ? `${styles.verdictIcon} ${styles.verdictBounce}` : styles.verdictIcon}
                data-testid="verdict-icon"
              >
                <Glyph ok={p.verdict === 'correct'} />
              </span>
              <div className={styles.verdictText} id={textId}>
                <p className={styles.verdictTitle}>{TITLES[p.verdict as 'correct' | 'wrong']}</p>
                {p.recap ? (
                  <p className={styles.recap} data-testid="answer-recap">
                    Tes réponses : <strong>{p.recap.letters}</strong>
                  </p>
                ) : null}
                {p.recap && p.recap.wrongLines.length > 0 ? (
                  <ul className={styles.wrongLines} data-testid="wrong-lines">
                    {p.recap.wrongLines.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                ) : null}
                {p.verdict === 'wrong' && !(p.recap && p.recap.wrongLines.length > 0) ? (
                  <p className={styles.solution}>
                    Bonne réponse : <strong>{p.correctText}</strong>
                  </p>
                ) : null}
                <p className={styles.explanation}>{p.explanation}</p>
                {p.source ? (
                  <p className={styles.sourceLine}>
                    Source :{' '}
                    <a href={p.source.url} target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>
                      {p.source.ref ?? p.source.url}
                      <span className={styles.srOnly}> (nouvel onglet)</span>
                    </a>{' '}
                    (page du {frenchDate(p.source.date)})
                  </p>
                ) : null}
                {p.verdict === 'correct' && (p.combo ?? 0) >= COMBO_MIN ? (
                  <Combo n={p.combo ?? 0} milestone={p.milestone ?? false} animate={p.animate} />
                ) : null}
              </div>
              <Mascot
                mood={p.verdict === 'correct' ? 'happy' : 'sad'}
                size={56}
                animated={p.animate}
                className={styles.verdictMascot}
              />
            </div>
          ) : null}
        </div>
        {showVerdict ? (
          <button
            ref={continueRef}
            type="button"
            className={styles.primary}
            data-tone={p.verdict}
            aria-describedby={textId}
            aria-disabled={!guard.armed || undefined}
            onClick={guard.onClick}
          >
            Continuer
          </button>
        ) : (
          <button type="button" className={styles.primary} disabled={!p.canCheck} onClick={p.onCheck}>
            Valider
          </button>
        )}
      </div>
    </footer>
  );
}
