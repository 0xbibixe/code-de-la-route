import { useState } from 'react';
import type { Blank } from '../../../content/schema';
import styles from './exercises.module.css';
import { arrowFocus, Keycap, OptionMark, optionState, useDigitKeys, type ExerciseProps } from './shared';

const GAP = '___';

export function BlankExercise({ question, onAnswer, disabled }: ExerciseProps<Blank>) {
  const [selected, setSelected] = useState<number | null>(null);
  const [before = '', ...rest] = question.prompt.split(GAP);
  const after = rest.join(GAP);
  const slotText = selected === null ? '' : question.options[selected] ?? '';
  const slotState = disabled && selected !== null ? (selected === question.answerIndex ? 'correct' : 'wrong') : 'idle';

  const pick = (index: number) => {
    if (disabled) return;
    setSelected(index);
    onAnswer(index);
  };
  useDigitKeys(question.options.length, disabled, pick);

  return (
    <div>
      <p className={`${styles.prompt} ${styles.sentence}`}>
        {before}
        <span data-testid="blank-slot" data-state={slotState} className={styles.slot}>
          {slotText}
        </span>
        {/* aria-label is prohibited on a generic span: the empty gap is named with hidden text instead. */}
        {slotText ? null : <span className={styles.srOnly}>(espace à compléter)</span>}
        {after}
      </p>
      <div className={`${styles.options} ${styles.chips}`} role="radiogroup" aria-label="Mots proposés" onKeyDown={arrowFocus}>
        {question.options.map((option, i) => {
          const state = optionState(i, selected, question.answerIndex, disabled);
          return (
            <button
              key={option}
              type="button"
              data-option
              data-state={state}
              role="radio"
              aria-checked={selected === i}
              aria-disabled={disabled || undefined}
              className={`${styles.option} ${styles.chip}`}
              onClick={() => pick(i)}
            >
              <Keycap n={i + 1} />
              <span className={styles.optionText}>{option}</span>
              <OptionMark state={state} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
