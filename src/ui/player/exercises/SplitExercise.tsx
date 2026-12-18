import { useState } from 'react';
import type { Split } from '../../../content/schema';
import styles from './exercises.module.css';
import { HINT_SPLIT } from '../questionToSpeech';
import { arrowFocus, Hint, OptionMark, useDigitKeys, type ExerciseProps, type OptionState } from './shared';

/** Exam letters: statement 1 is A (Oui) / B (Non), statement 2 is C / D, statement 3 is E / F. */
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'] as const;
const CHOICES = [
  { label: 'Oui', value: true },
  { label: 'Non', value: false },
] as const;

type Pick = boolean | undefined;

/** Graded look of one Oui/Non button of one statement. */
export function splitOptionState(value: boolean, picked: Pick, expected: boolean, disabled: boolean): OptionState {
  if (!disabled) return picked === value ? 'selected' : 'idle';
  if (value === expected) return 'correct';
  return picked === value ? 'wrong' : 'idle';
}

/** Answer only once every statement has a Oui or a Non (until then the Check button stays off). */
const complete = (picks: readonly Pick[]): boolean[] | null =>
  picks.every((p): p is boolean => p !== undefined) ? [...picks] : null;

/** One stem, several statements, Oui / Non for each, like the official exam. Keys 1..2n pick A..F. */
export function SplitExercise({ question, onAnswer, disabled }: ExerciseProps<Split>) {
  const [picks, setPicks] = useState<readonly Pick[]>(() => question.parts.map(() => undefined));

  const pick = (part: number, value: boolean) => {
    if (disabled) return;
    const next = picks.map((p, i) => (i === part ? value : p));
    setPicks(next);
    onAnswer(complete(next));
  };
  useDigitKeys(question.parts.length * 2, disabled, (n) => pick(Math.floor(n / 2), n % 2 === 0));

  return (
    <div>
      <h2 className={styles.prompt}>{question.prompt}</h2>
      <Hint text={HINT_SPLIT} />
      {question.parts.map((part, p) => (
        <div key={part.text} className={styles.splitPart}>
          <p className={styles.splitText}>{part.text}</p>
          <div className={styles.tfRow} role="radiogroup" aria-label={part.text} onKeyDown={arrowFocus}>
            {CHOICES.map((c, j) => {
              const state = splitOptionState(c.value, picks[p], part.answer, disabled);
              return (
                <button
                  key={c.label}
                  type="button"
                  data-option
                  data-state={state}
                  role="radio"
                  aria-checked={picks[p] === c.value}
                  aria-disabled={disabled || undefined}
                  className={`${styles.option} ${styles.tfOption}`}
                  onClick={() => pick(p, c.value)}
                >
                  <span className={styles.keycap} aria-hidden="true">{LETTERS[p * 2 + j]}</span>
                  <span className={styles.optionText}>{c.label}</span>
                  <OptionMark state={state} />
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
