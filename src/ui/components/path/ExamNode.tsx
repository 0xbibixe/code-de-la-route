import { Link } from 'react-router-dom';
import { EXAM } from '../../player/routes';
import { Icon } from '../Icon';

/** End of the path: the mock exam, always reachable. */
export function ExamNode({ lastScore }: { lastScore: { score: number; total: number } | null }) {
  const sub = lastScore ? `Dernier score : ${lastScore.score}/${lastScore.total}` : '40 questions, 35 pour réussir';
  return (
    <section className="path-exam" aria-label="Fin du parcours">
      <Link to={EXAM} className="path-exam__link" aria-label={`Examen blanc : ${sub}`}>
        <span className="path-exam__disc">
          <Icon name="trophy" size={40} />
        </span>
        <span className="path-exam__text" aria-hidden="true">
          <span className="path-exam__title">
            Examen blanc
          </span>
          <span className="path-exam__sub">{sub}</span>
        </span>
      </Link>
    </section>
  );
}
