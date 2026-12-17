import { useState } from 'react';
import { gradeAnswer, type Answer } from '../../engine/grade';
import { useReducedMotion } from '../motion/hooks';
import { correctAnswerText, ExerciseFrame } from '../player/ExerciseFrame';
import { FeedbackBar, type Verdict } from '../player/FeedbackBar';
import { DEMO_QUESTIONS, type DemoQuestion } from './galleryData';

/** One playable question: check it, read the verdict banner, "Continuer" starts it again. Writes nothing. */
function DemoPlayer({ demo }: { demo: DemoQuestion }) {
  const reduced = useReducedMotion();
  const { question } = demo;
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [verdict, setVerdict] = useState<Verdict>('idle');
  const [round, setRound] = useState(0);

  const check = () => {
    if (answer === null) return;
    setVerdict(gradeAnswer(question, answer) ? 'correct' : 'wrong');
  };
  const again = () => {
    setAnswer(null);
    setVerdict('idle');
    setRound((n) => n + 1);
  };

  return (
    <div className="gallery__demo" data-testid="gallery-demo">
      <ExerciseFrame
        key={`${question.id}-${round}`}
        question={question}
        onAnswer={setAnswer}
        disabled={verdict !== 'idle'}
        autoFocus={false}
      />
      <FeedbackBar
        verdict={verdict}
        explanation={question.explanation}
        correctText={correctAnswerText(question)}
        source={question.source}
        canCheck={answer !== null}
        animate={!reduced}
        onCheck={check}
        onContinue={again}
      />
    </div>
  );
}

/** The six exercise types, one real course question each, in a store-free sandbox. */
export function ExerciseDemos() {
  const [index, setIndex] = useState(0);
  const demo = DEMO_QUESTIONS[index] ?? DEMO_QUESTIONS[0];
  if (!demo) return null;
  return (
    <div>
      <div className="gallery__chips" role="group" aria-label="Type d’exercice">
        {DEMO_QUESTIONS.map((d, i) => (
          <button
            key={d.question.id}
            type="button"
            className="gallery__chip"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            {d.label}
          </button>
        ))}
      </div>
      <DemoPlayer key={demo.question.id} demo={demo} />
      <p className="gallery__note">Démo : rien n’est enregistré, ni XP ni cœurs.</p>
    </div>
  );
}
