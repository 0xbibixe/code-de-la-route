import { useState } from 'react';
import type { TrueFalse } from '../../../content/schema';
import styles from './exercises.module.css';
import { HINT_SINGLE } from '../questionToSpeech';
import { arrowFocus, Hint, Keycap, OptionMark, optionState, useDigitKeys, type ExerciseProps } from './shared';

const LABELS = ['Vrai', 'Faux'] as const;

export function TrueFalseExercise({ question, onAnswer, disabled }: ExerciseProps<TrueFalse>) {
  const [selected, setSelected] = useState<number | null>(null);
  const answerIndex = question.answer ? 0 : 1;

  const pick = (index: number) => {
    if (disabled) return;
    setSelected(index);
    onAnswer(index === 0);
  };
  useDigitKeys(2, disabled, pick);

  return (
    <div>
      <h2 className={styles.prompt}>{question.prompt}</h2>
      <Hint text={HINT_SINGLE} />
      <div className={styles.tfRow} role="radiogroup" aria-label="Vrai ou faux" onKeyDown={arrowFocus}>
        {LABELS.map((label, i) => {
          const state = optionState(i, selected, answerIndex, disabled);
          return (
            <button
              key={label}
              type="button"
              data-option
              data-state={state}
              role="radio"
              aria-checked={selected === i}
              aria-disabled={disabled || undefined}
              className={`${styles.option} ${styles.tfOption}`}
              onClick={() => pick(i)}
            >
              <Keycap n={i + 1} />
              <span className={styles.optionText}>{label}</span>
              <OptionMark state={state} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
