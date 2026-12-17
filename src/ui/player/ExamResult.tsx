import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { EXAM_PASS_SCORE } from '../../engine/exam';
import { AchievementMedal } from '../components/AchievementMedal';
import { Mascot } from '../components/Mascot';
import { achievementTitle } from '../lib/labels';
import examStyles from './exam.module.css';
import { EXAM_FORMAT_NOTE, faultsLabel, themeTitle } from './examFormat';
import { coursePath, EXAM } from './routes';
import type { ExamOutcome } from './useExamSession';

export interface ExamResultProps {
  outcome: ExamOutcome;
  reducedMotion: boolean;
  onReview: () => void;
  onRetry: () => void;
}

function FaultsPanel({ faults, asked }: { faults: Readonly<Record<string, number>>; asked: Readonly<Record<string, number>> }) {
  const rows = Object.entries(faults).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  if (rows.length === 0) return null;
  return (
    <section className={examStyles.panel} aria-labelledby="exam-faults">
      <h2 id="exam-faults" className={examStyles.panelTitle}>Fautes par thème</h2>
      <ul className={examStyles.rows}>
        {rows.map(([slug, n]) => (
          <li key={slug} className={examStyles.row}>
            <span className={examStyles.rowTitle}>{themeTitle(slug)}</span>
            <span className={examStyles.rowFaults}>
              {faultsLabel(n)} sur {asked[slug] ?? n}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ReviseThemes({ slugs }: { slugs: readonly string[] }) {
  if (slugs.length === 0) return null;
  return (
    <section className={examStyles.panel} aria-labelledby="exam-revise">
      <h2 id="exam-revise" className={examStyles.panelTitle}>Réviser ces thèmes</h2>
      <ul className={examStyles.rows}>
        {slugs.map((slug) => (
          <li key={slug} className={examStyles.row}>
            <Link to={coursePath(slug)} className={examStyles.rowLink}>{themeTitle(slug)}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ExamResult({ outcome, reducedMotion, onReview, onRetry }: ExamResultProps) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);
  const { grade } = outcome;
  const faultySlugs = Object.entries(grade.faultsByTheme).sort((a, b) => b[1] - a[1]).map(([slug]) => slug);
  return (
    <main className={`${examStyles.root} ${examStyles.result}`} aria-labelledby="exam-result-title" data-testid="exam-result">
      <Mascot mood={grade.passed ? 'celebrate' : 'happy'} size={112} animated={!reducedMotion} />
      <h1 id="exam-result-title" ref={heading} tabIndex={-1} className={examStyles.verdict} data-passed={grade.passed}>
        {grade.passed ? 'Réussi' : 'Échec'}
      </h1>
      <p className={examStyles.score} data-testid="exam-score">
        <span aria-hidden="true">{grade.score}<small>/{grade.total}</small></span>
        <span className="visually-hidden">Score : {grade.score} sur {grade.total}</span>
      </p>
      <p className={examStyles.hint}>
        {grade.passed
          ? `Il fallait ${EXAM_PASS_SCORE} bonnes réponses : c’est atteint.`
          : `Il fallait ${EXAM_PASS_SCORE} bonnes réponses, soit ${EXAM_PASS_SCORE - grade.score} de plus. Les questions ratées reviennent en révision.`}
      </p>
      <p className={examStyles.xp}>+{outcome.xp} XP</p>
      <FaultsPanel faults={grade.faultsByTheme} asked={grade.askedByTheme} />
      {outcome.newAchievements.length > 0 ? (
        <section className={examStyles.panel} aria-labelledby="exam-badges">
          <h2 id="exam-badges" className={examStyles.panelTitle}>Nouveau succès</h2>
          <ul className={examStyles.badges}>
            {outcome.newAchievements.map((id) => (
              <li key={id}>
                <AchievementMedal id={id} size={36} />
                <span>{achievementTitle(id)}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <ReviseThemes slugs={faultySlugs} />
      <div className={examStyles.actions}>
        {grade.wrongIds.length > 0 ? (
          <button type="button" className={examStyles.cta} onClick={onReview}>Revoir mes erreurs</button>
        ) : null}
        <button type="button" className={examStyles.ghost} onClick={onRetry}>Refaire un examen</button>
        <Link to={EXAM} className={examStyles.ghost}>Retour à l’examen blanc</Link>
      </div>
      <p className={examStyles.note}>{EXAM_FORMAT_NOTE}</p>
    </main>
  );
}
