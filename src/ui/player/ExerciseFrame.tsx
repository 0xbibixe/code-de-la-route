import { useEffect, useRef } from 'react';
import type { Question } from '../../content/schema';
import type { Answer } from '../../engine/grade';
import { BlankExercise } from './exercises/BlankExercise';
import { MatchExercise } from './exercises/MatchExercise';
import { McqExercise } from './exercises/McqExercise';
import { MultiExercise } from './exercises/MultiExercise';
import { OrderExercise } from './exercises/OrderExercise';
import { SplitExercise } from './exercises/SplitExercise';
import { TrueFalseExercise } from './exercises/TrueFalseExercise';
import styles from './player.module.css';
import { QuestionMedia } from './QuestionMedia';
import { RATE_DEFAULT, clampRate } from './speak';
import { useLearner } from '../../store/useLearner';
import { Icon } from '../components/Icon';
import { useQuestionSpeech } from './useQuestionSpeech';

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
    case 'split':
      return <SplitExercise question={question} onAnswer={onAnswer} disabled={disabled} />;
  }
}

const KIND_LABEL: Record<Question['type'], string> = {
  mcq: 'Choisissez la bonne réponse',
  multi: 'Cochez les bonnes réponses',
  truefalse: 'Vrai ou faux ?',
  blank: 'Complétez la phrase',
  order: 'Remettez dans l’ordre',
  match: 'Associez les paires',
  split: 'Oui ou non, pour chaque affirmation',
};

/** Speaker button of the question header: reads the question, becomes "stop" while reading. */
function ListenButton({ question, autoRead }: { question: Question; autoRead: boolean }) {
  const rate = useLearner((s) => clampRate(s.settings.speechRate ?? RATE_DEFAULT));
  const autoOn = useLearner((s) => s.settings.autoRead ?? false) && autoRead;
  const { supported, speaking, toggle } = useQuestionSpeech(question, rate, autoOn);
  const label = speaking ? 'Arrêter la lecture' : 'Écouter la question';
  const title = supported ? label : 'Lecture audio indisponible sur cet appareil';
  return (
    <button
      type="button"
      className={styles.listen}
      aria-label={supported ? label : 'Écouter la question (indisponible sur cet appareil)'}
      aria-pressed={supported ? speaking : undefined}
      aria-disabled={!supported || undefined}
      title={title}
      data-testid="listen-button"
      data-speaking={speaking || undefined}
      onClick={supported ? toggle : undefined}
    >
      <Icon name={speaking ? 'stop' : 'speaker'} size={22} />
    </button>
  );
}

/** Wraps one exercise: kind label, audio button, media, entrance focus for screen readers. Re-mount (key) per question. */
export function ExerciseFrame(props: ExerciseFrameProps) {
  const ref = useRef<HTMLElement>(null);
  const isGallery = props.autoFocus === false;
  useEffect(() => {
    if (!isGallery) ref.current?.focus({ preventScroll: true });
    // Mount-only: the focus jump belongs to the entrance of a question.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <section ref={ref} tabIndex={-1} className={styles.frame} aria-label={KIND_LABEL[props.question.type]}>
      <div className={styles.kindRow}>
        <p className={styles.kind}>{KIND_LABEL[props.question.type]}</p>
        <ListenButton question={props.question} autoRead={!isGallery} />
      </div>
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
    case 'split':
      return splitAnswerText(q.parts.map((p) => p.text), q.parts.map((p) => p.answer));
  }
}

/** "statement : Oui ; statement : Non" for a split question (solution or given answer). */
export function splitAnswerText(texts: readonly string[], answers: readonly boolean[]): string {
  return texts.map((t, i) => `${t} : ${answers[i] ? 'Oui' : 'Non'}`).join(' ; ');
}
