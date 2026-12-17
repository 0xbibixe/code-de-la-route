import { Link } from 'react-router-dom';
import { courseReadiness } from '../../engine';
import { useLearner } from '../../store';
import { Card } from '../components/Card';
import { Icon, type IconName } from '../components/Icon';
import { Mascot } from '../components/Mascot';
import { ReadinessGauge } from '../components/ReadinessGauge';
import { useDisplayStreak } from '../hooks/learner';
import { slugOfId } from '../hooks/courseStore';
import { useCourses } from '../hooks/useCourses';
import { achievementIds } from '../lib/labels';
import { startedViews } from '../lib/progress';

interface Stat {
  id: string;
  icon: IconName;
  value: number;
  label: string;
}

export default function Profile() {
  const xp = useLearner((s) => s.xp);
  const best = useLearner((s) => Math.max(s.streak.best, s.streak.count));
  const done = useLearner((s) => s.lessonDone);
  const passed = useLearner((s) => Object.keys(s.coursePassed).length);
  const owned = useLearner((s) => s.achievements.length);
  const boxes = useLearner((s) => s.boxes);
  const streak = useDisplayStreak();
  const started = startedViews(useCourses(Object.keys(done).map(slugOfId)), done);

  const stats: Stat[] = [
    { id: 'xp', icon: 'bolt', value: xp, label: 'XP au total' },
    { id: 'streak', icon: 'flame', value: streak, label: 'Jours de suite' },
    { id: 'best', icon: 'trophy', value: best, label: 'Meilleure série' },
    { id: 'lessons', icon: 'check', value: Object.keys(done).length, label: 'Leçons terminées' },
    { id: 'passed', icon: 'medal', value: passed, label: 'Quiz officiels réussis' },
  ];

  return (
    <div className="page page--profile">
      <header className="profile-head">
        <Mascot mood={streak > 0 ? 'happy' : 'idle'} size={88} />
        <div>
          <h1 className="display">Ton profil</h1>
          <p className="muted small">Tout est enregistré sur cet appareil uniquement.</p>
        </div>
      </header>

      <ul className="stats" aria-label="Statistiques">
        {stats.map((s) => (
          <li key={s.id} className={`stat stat--${s.id}`}>
            <Icon name={s.icon} size={22} />
            <span className="stat__value" data-testid={`stat-${s.id}`}>
              {s.value}
            </span>
            <span className="stat__label">{s.label}</span>
          </li>
        ))}
      </ul>

      <nav className="link-list" aria-label="Plus">
        <Link to="/succes" className="link-row">
          <Icon name="trophy" size={22} />
          <span className="link-row__text">Succès</span>
          <span className="link-row__meta">
            {owned} sur {achievementIds().length}
          </span>
        </Link>
        <Link to="/reglages" className="link-row">
          <Icon name="settings" size={22} />
          <span className="link-row__text">Réglages</span>
        </Link>
      </nav>

      {started.length > 0 && (
        <Card aria-labelledby="profile-ready">
          <h2 id="profile-ready" className="section-title">
            Préparation au quiz officiel
          </h2>
          <div className="readiness__list">
            {started.map((v) => (
              <ReadinessGauge key={v.slug} title={v.title} value={v.course ? courseReadiness(v.course, boxes) : 0} />
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
