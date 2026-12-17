import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import type { ExamEntry } from '../../engine/exam';
import { gradeAnswer } from '../../engine/grade';
import examStyles from './exam.module.css';
import { correctAnswerText } from './ExerciseFrame';
import { frenchDate, givenAnswerText, lessonIdOfQuestion } from './examFormat';
import { QuestionMedia } from './QuestionMedia';
import { lessonPath } from './routes';
import { themeOfQuestionId } from '../../engine/exam';

export interface ExamReviewProps {
  entries: readonly ExamEntry[];
  onBack: () => void;
}

function Miss({ entry, number }: { entry: ExamEntry; number: number }) {
  const { question: q, answer } = entry;
  return (
    <li className={examStyles.miss} data-testid="exam-miss">
      <p className={examStyles.missNum}>Question {number}</p>
      <p className={examStyles.missPrompt}>{q.prompt}</p>
      {q.media ? <QuestionMedia media={q.media} /> : null}
      <p className={examStyles.given}>Ta réponse : {givenAnswerText(q, answer)}</p>
      <p className={examStyles.good}>Bonne réponse : <strong>{correctAnswerText(q)}</strong></p>
      <p className={examStyles.why}>{q.explanation}</p>
      <p className={examStyles.sourceLine}>
        Source :{' '}
        <a href={q.source.url} target="_blank" rel="noopener noreferrer" className={examStyles.source}>
          {q.source.ref ?? q.source.url}
          <span className="visually-hidden"> (nouvel onglet)</span>
        </a>{' '}
        (page du {frenchDate(q.source.date)})
      </p>
      <Link
        to={lessonPath(themeOfQuestionId(q.id), lessonIdOfQuestion(q.id))}
        className={examStyles.rowLink}
      >
        Revoir la leçon
      </Link>
    </li>
  );
}

/** Missed questions of the exam, each with the correction, the explanation and its source. */
export function ExamReview({ entries, onBack }: ExamReviewProps) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);
  const missed = entries
    .map((entry, i) => ({ entry, number: i + 1 }))
    .filter(({ entry }) => entry.answer === null || !gradeAnswer(entry.question, entry.answer));
  return (
    <main className={`${examStyles.root} ${examStyles.review}`} data-testid="exam-review" aria-labelledby="exam-review-title">
      <div className={examStyles.reviewHead}>
        <button type="button" className={examStyles.ghost} onClick={onBack}>Retour au résultat</button>
        <h1 id="exam-review-title" ref={heading} tabIndex={-1} className={examStyles.panelTitle}>
          Mes erreurs ({missed.length})
        </h1>
      </div>
      <ol className={examStyles.reviewList}>
        {missed.map(({ entry, number }) => (
          <Miss key={entry.question.id} entry={entry} number={number} />
        ))}
      </ol>
    </main>
  );
}
