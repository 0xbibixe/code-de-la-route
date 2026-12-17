import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { EXAM_PASS_SCORE, EXAM_QUESTION_COUNT, EXAM_SECONDS_PER_QUESTION, type ExamRecord } from '../../engine/exam';
import { useLearner } from '../../store';
import { Button, ButtonLink } from '../components/Button';
import { Card } from '../components/Card';
import { Mascot } from '../components/Mascot';
import { clearRun, readRun } from '../player/examRun';
import { EXAM_FORMAT_NOTE } from '../player/examFormat';
import { EXAM_PLAY } from '../player/routes';
import styles from './exam.module.css';

const BEST_SHOWN = 3;

export const timerLabel = (seconds: number): string => (seconds > 0 ? `${seconds} s par question` : 'sans chrono');

const dateLabel = (at: number): string =>
  new Date(at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });

/** Best attempts first (score, then most recent). */
export const bestExams = (history: readonly ExamRecord[], n: number = BEST_SHOWN): ExamRecord[] =>
  [...history].sort((a, b) => b.score - a.score || b.at - a.at).slice(0, n);

function Rules({ seconds }: { seconds: number }) {
  return (
    <Card tone="sky" aria-labelledby="exam-title">
      <h1 id="exam-title" className="display display--on-sky">Examen blanc</h1>
      <ul className={styles.rules}>
        <li>{EXAM_QUESTION_COUNT} questions mélangeant tous les thèmes</li>
        <li>{EXAM_PASS_SCORE} bonnes réponses minimum pour réussir</li>
        <li>Chrono : {timerLabel(seconds)}</li>
        <li>Pas de correction pendant l’examen, pas de retour en arrière</li>
      </ul>
    </Card>
  );
}

function Scores({ history }: { history: readonly ExamRecord[] }) {
  const last = history[history.length - 1];
  if (!last) {
    return (
      <Card aria-labelledby="exam-scores">
        <h2 id="exam-scores" className="section-title">Tes scores</h2>
        <p className="muted">Aucun examen passé pour l’instant. Le premier débloque un succès.</p>
      </Card>
    );
  }
  return (
    <Card aria-labelledby="exam-scores">
      <h2 id="exam-scores" className="section-title">Tes scores</h2>
      <p>
        Dernier score : <strong className={styles.big}>{last.score}/{last.total}</strong>{' '}
        <span className={last.passed ? styles.ok : styles.ko}>{last.passed ? 'Réussi' : 'Échec'}</span>
      </p>
      <h3 className={styles.sub}>Meilleurs scores</h3>
      <ol className={styles.best}>
        {bestExams(history).map((r) => (
          <li key={r.at}>
            <strong>{r.score}/{r.total}</strong>
            <span className="muted small">{dateLabel(r.at)}</span>
          </li>
        ))}
      </ol>
    </Card>
  );
}

function ResumeCard({ answered, total, onResume, onDrop }: { answered: number; total: number; onResume: () => void; onDrop: () => void }) {
  return (
    <Card aria-labelledby="exam-resume">
      <h2 id="exam-resume" className="section-title">Examen en cours</h2>
      <p className="muted">Tu as répondu à {answered} questions sur {total}. Tu peux reprendre là où tu t’es arrêté.</p>
      <Button block icon="play" onClick={onResume}>Reprendre l’examen</Button>
      <Button block variant="ghost" onClick={onDrop}>Abandonner cet examen</Button>
    </Card>
  );
}

export default function Exam() {
  const navigate = useNavigate();
  const history = useLearner((s) => s.exams);
  const seconds = useLearner((s) => s.settings.examSeconds ?? EXAM_SECONDS_PER_QUESTION);
  const [run, setRun] = useState(readRun);
  const start = () => {
    clearRun();
    navigate(EXAM_PLAY);
  };
  return (
    <div className="page page--exam">
      <Rules seconds={run ? run.secondsPerQuestion : seconds} />
      {run ? (
        <ResumeCard
          answered={run.answers.length}
          total={run.ids.length}
          onResume={() => navigate(EXAM_PLAY)}
          onDrop={() => {
            clearRun();
            setRun(null);
          }}
        />
      ) : (
        <div className={styles.start}>
          <Mascot mood="thinking" size={72} />
          <Button block icon="play" onClick={start}>Démarrer l’examen blanc</Button>
        </div>
      )}
      <Scores history={history} />
      <p className="muted small" data-testid="exam-format-note">{EXAM_FORMAT_NOTE}</p>
      <ButtonLink to="/reglages" variant="ghost" icon="settings">Régler le chrono</ButtonLink>
    </div>
  );
}
