import { useState } from 'react';
import type { Multi } from '../../../content/schema';
import styles from './exercises.module.css';
import { OptionMark, useDigitKeys, type ExerciseProps, type OptionState } from './shared';

/** Graded look of one box: ticked right = correct, ticked wrong = wrong, missed right = correct. */
export function multiOptionState(
  index: number,
  ticked: readonly number[],
  answerIndexes: readonly number[],
  disabled: boolean,
): OptionState {
  const isTicked = ticked.includes(index);
  if (!disabled) return isTicked ? 'selected' : 'idle';
  if (answerIndexes.includes(index)) return 'correct';
  return isTicked ? 'wrong' : 'idle';
}

/** Exam style: tick every right choice. The answer is the sorted list of ticked indexes. */
export function MultiExercise({ question, onAnswer, disabled }: ExerciseProps<Multi>) {
  const [ticked, setTicked] = useState<readonly number[]>([]);

  const toggle = (index: number) => {
    if (disabled) return;
    const next = ticked.includes(index) ? ticked.filter((i) => i !== index) : [...ticked, index];
    const sorted = [...next].sort((a, b) => a - b);
    setTicked(sorted);
    onAnswer(sorted.length > 0 ? sorted : null);
  };
  useDigitKeys(question.choices.length, disabled, toggle);

  return (
    <div>
      <h2 className={styles.prompt}>{question.prompt}</h2>
      <p className={styles.hint}>Plusieurs réponses possibles : cochez toutes les bonnes réponses.</p>
      <div className={styles.options} role="group" aria-label="Réponses possibles">
        {question.choices.map((choice, i) => {
          const state = multiOptionState(i, ticked, question.answerIndexes, disabled);
          const checked = ticked.includes(i);
          return (
            <button
              key={choice}
              type="button"
              role="checkbox"
              aria-checked={checked}
              data-option
              data-state={state}
              aria-disabled={disabled || undefined}
              className={styles.option}
              onClick={() => toggle(i)}
            >
              <span className={styles.checkbox} data-checked={checked || undefined} aria-hidden="true">
                {checked ? '✓' : ''}
              </span>
              <span className={styles.optionText}>{choice}</span>
              <OptionMark state={state} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
