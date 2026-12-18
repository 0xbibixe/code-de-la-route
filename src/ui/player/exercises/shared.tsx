import { useEffect, useRef, type KeyboardEvent as ReactKeyEvent } from 'react';
import type { Answer } from '../../../engine/grade';
import styles from './exercises.module.css';

/** `null` means "no complete answer yet" (the Check button stays disabled). */
export interface ExerciseProps<Q> {
  question: Q;
  onAnswer: (a: Answer | null) => void;
  disabled: boolean;
}

export type OptionState = 'idle' | 'selected' | 'correct' | 'wrong';

/** Maps keys 1..count to `pick(index)` while the exercise is active. */
export function useDigitKeys(count: number, disabled: boolean, pick: (index: number) => void): void {
  const pickRef = useRef(pick);
  pickRef.current = pick;
  useEffect(() => {
    if (disabled) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('[role="dialog"]')) return;
      const n = Number(e.key);
      if (Number.isInteger(n) && n >= 1 && n <= count) pickRef.current(n - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [count, disabled]);
}

export function optionState(
  index: number,
  selected: number | null,
  answerIndex: number,
  disabled: boolean,
): OptionState {
  if (disabled) {
    if (index === answerIndex) return 'correct';
    return index === selected ? 'wrong' : 'idle';
  }
  return index === selected ? 'selected' : 'idle';
}

/** Arrow keys move focus between the options of a radio group (selection stays on Space / Enter / click). */
export function arrowFocus(e: ReactKeyEvent<HTMLElement>): void {
  const forward = e.key === 'ArrowDown' || e.key === 'ArrowRight';
  const backward = e.key === 'ArrowUp' || e.key === 'ArrowLeft';
  if (!forward && !backward) return;
  const items = [...e.currentTarget.querySelectorAll<HTMLElement>('[role="radio"]')];
  const at = items.indexOf(document.activeElement as HTMLElement);
  if (at < 0) return;
  e.preventDefault();
  items[(at + (forward ? 1 : -1) + items.length) % items.length]?.focus();
}

/** Exam-style instruction under the prompt, in parentheses ("(Une réponse possible)"). */
export function Hint({ text }: { text: string }) {
  return (
    <p className={styles.hint} data-testid="question-hint">
      {`(${text})`}
    </p>
  );
}

export function Keycap({ n }: { n: number }) {
  return (
    <span className={styles.keycap} aria-hidden="true">
      {n}
    </span>
  );
}

/** Text + glyph companion to the colour of a graded option (never colour only). */
export function OptionMark({ state }: { state: OptionState }) {
  if (state === 'correct') {
    return (
      <>
        <span className={styles.mark} aria-hidden="true">✓</span>
        <span className={styles.srOnly}> (bonne réponse)</span>
      </>
    );
  }
  if (state === 'wrong') {
    return (
      <>
        <span className={styles.mark} aria-hidden="true">✗</span>
        <span className={styles.srOnly}> (votre réponse)</span>
      </>
    );
  }
  return null;
}
