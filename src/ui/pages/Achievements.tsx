import { useId } from 'react';
import { Link } from 'react-router-dom';
import { useLearner } from '../../store';
import { AchievementMedal } from '../components/AchievementMedal';
import { Icon } from '../components/Icon';
import { ACHIEVEMENTS, achievementIds } from '../lib/labels';

function Item({ id, unlocked }: { id: string; unlocked: boolean }) {
  const titleId = useId();
  const a = ACHIEVEMENTS[id]!;
  return (
    <li className={`achievement${unlocked ? ' achievement--on' : ''}`} aria-labelledby={titleId}>
      <span className="achievement__icon">
        <AchievementMedal id={id} size={48} />
      </span>
      <span className="achievement__text">
        <span id={titleId} className="achievement__title">
          {a.title}
        </span>
        <span className="achievement__desc">{a.description}</span>
      </span>
      <span className="achievement__state">{unlocked ? 'Débloqué' : 'Verrouillé'}</span>
    </li>
  );
}

export default function Achievements() {
  const owned = useLearner((s) => s.achievements);
  const ids = achievementIds();
  const count = ids.filter((id) => owned.includes(id)).length;
  return (
    <div className="page page--achievements">
      <Link to="/profil" className="back-link">
        <Icon name="back" size={20} />
        Profil
      </Link>
      <header className="page-head">
        <h1 className="display">Succès</h1>
        <p className="muted">
          {count} sur {ids.length} débloqués. Chacun récompense une habitude, pas un score.
        </p>
      </header>
      <ul className="achievements" aria-label="Liste des succès">
        {ids.map((id) => (
          <Item key={id} id={id} unlocked={owned.includes(id)} />
        ))}
      </ul>
    </div>
  );
}
