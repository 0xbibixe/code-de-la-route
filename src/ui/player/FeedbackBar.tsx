import { useEffect, useId, useRef, useState } from 'react';
import { Mascot } from '../components/Mascot';
import styles from './player.module.css';

export type Verdict = 'idle' | 'correct' | 'wrong';

export interface FeedbackBarProps {
  verdict: Verdict;
  explanation: string;
  correctText: string;
  canCheck: boolean;
  animate: boolean;
  onCheck: () => void;
  onContinue: () => void;
}

const TITLES = { correct: 'Correct !', wrong: 'Pas tout à fait' } as const;

/** A "Continuer" tap this soon after the verdict is the second half of a double tap on "Vérifier". */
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
 * Bottom bar: "Vérifier" while answering, verdict + explanation + "Continuer" after.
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
              <span className={styles.verdictIcon}>
                <Glyph ok={p.verdict === 'correct'} />
              </span>
              <div className={styles.verdictText} id={textId}>
                <p className={styles.verdictTitle}>{TITLES[p.verdict as 'correct' | 'wrong']}</p>
                {p.verdict === 'wrong' ? (
                  <p className={styles.solution}>
                    Bonne réponse : <strong>{p.correctText}</strong>
                  </p>
                ) : null}
                <p className={styles.explanation}>{p.explanation}</p>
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
            Vérifier
          </button>
        )}
      </div>
    </footer>
  );
}
