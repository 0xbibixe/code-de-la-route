import { useState } from 'react';
import type { Mcq } from '../../../content/schema';
import styles from './exercises.module.css';
import { HINT_SINGLE } from '../questionToSpeech';
import { arrowFocus, Hint, Keycap, OptionMark, optionState, useDigitKeys, type ExerciseProps } from './shared';

export function McqExercise({ question, onAnswer, disabled }: ExerciseProps<Mcq>) {
  const [selected, setSelected] = useState<number | null>(null);

  const pick = (index: number) => {
    if (disabled) return;
    setSelected(index);
    onAnswer(index);
  };
  useDigitKeys(question.choices.length, disabled, pick);

  return (
    <div>
      {question.context ? (
        <aside className={styles.context} aria-label="Scénario">
          <span className={styles.contextTag}>Scénario</span>
          <p>{question.context}</p>
        </aside>
      ) : null}
      <h2 className={styles.prompt}>{question.prompt}</h2>
      <Hint text={HINT_SINGLE} />
      <div className={styles.options} role="radiogroup" aria-label="Réponses possibles" onKeyDown={arrowFocus}>
        {question.choices.map((choice, i) => {
          const state = optionState(i, selected, question.answerIndex, disabled);
          return (
            <button
              key={choice}
              type="button"
              data-option
              data-state={state}
              role="radio"
              aria-checked={selected === i}
              aria-disabled={disabled || undefined}
              className={styles.option}
              onClick={() => pick(i)}
            >
              <Keycap n={i + 1} />
              <span className={styles.optionText}>{choice}</span>
              <OptionMark state={state} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
