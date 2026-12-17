import { useEffect, useRef } from 'react';
import type { Question } from '../../content/schema';
import type { Answer } from '../../engine/grade';
import { BlankExercise } from './exercises/BlankExercise';
import { MatchExercise } from './exercises/MatchExercise';
import { McqExercise } from './exercises/McqExercise';
import { MultiExercise } from './exercises/MultiExercise';
import { OrderExercise } from './exercises/OrderExercise';
import { TrueFalseExercise } from './exercises/TrueFalseExercise';
import styles from './player.module.css';
import { QuestionMedia } from './QuestionMedia';

export interface ExerciseFrameProps {
  question: Question;
  onAnswer: (a: Answer | null) => void;
  disabled: boolean;
  /** Move focus to the exercise on mount (default true; the gallery turns it off). */
  autoFocus?: boolean;
}

function renderExercise({ question, onAnswer, disabled }: ExerciseFrameProps) {
  switch (question.type) {
    case 'mcq':
      return <McqExercise question={question} onAnswer={onAnswer} disabled={disabled} />;
    case 'multi':
      return <MultiExercise question={question} onAnswer={onAnswer} disabled={disabled} />;
    case 'truefalse':
      return <TrueFalseExercise question={question} onAnswer={onAnswer} disabled={disabled} />;
    case 'blank':
      return <BlankExercise question={question} onAnswer={onAnswer} disabled={disabled} />;
    case 'order':
      return <OrderExercise question={question} onAnswer={onAnswer} disabled={disabled} />;
    case 'match':
      return <MatchExercise question={question} onAnswer={onAnswer} disabled={disabled} />;
  }
}

const KIND_LABEL: Record<Question['type'], string> = {
  mcq: 'Choisissez la bonne réponse',
  multi: 'Cochez les bonnes réponses',
  truefalse: 'Vrai ou faux ?',
  blank: 'Complétez la phrase',
  order: 'Remettez dans l’ordre',
  match: 'Associez les paires',
};

/** Wraps one exercise: kind label, entrance focus for screen readers. Re-mount (key) per question. */
export function ExerciseFrame(props: ExerciseFrameProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (props.autoFocus !== false) ref.current?.focus({ preventScroll: true });
    // Mount-only: the focus jump belongs to the entrance of a question.
  }, []);
  return (
    <section ref={ref} tabIndex={-1} className={styles.frame} aria-label={KIND_LABEL[props.question.type]}>
      <p className={styles.kind}>{KIND_LABEL[props.question.type]}</p>
      {props.question.media ? <QuestionMedia media={props.question.media} /> : null}
      {renderExercise(props)}
    </section>
  );
}

/** Plain-text solution used in the feedback bar when the answer was wrong. */
export function correctAnswerText(q: Question): string {
  switch (q.type) {
    case 'mcq':
      return q.choices[q.answerIndex] ?? '';
    case 'multi':
      return q.answerIndexes.map((i) => q.choices[i] ?? '').join(' ; ');
    case 'blank':
      return q.options[q.answerIndex] ?? '';
    case 'truefalse':
      return q.answer ? 'Vrai' : 'Faux';
    case 'order':
      return q.items.map((item, i) => `${i + 1}. ${item}`).join('  ');
    case 'match':
      return q.pairs.map((p) => `${p.left} = ${p.right}`).join(' ; ');
  }
}
