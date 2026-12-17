import { useLearner } from '../../../store';
import { useDisplayStreak, useNow } from '../../hooks/learner';
import { plural } from '../../lib/labels';
import { streakWeek } from '../../lib/quests';
import { Icon } from '../Icon';
import { StreakFlame } from '../StreakFlame';
import '../../../styles/path.css';

/** Streak card: flame, days in a row, and the week (Monday to Sunday) with a tick on the days practised. */
export function StreakCard() {
  const streak = useDisplayStreak();
  const lastDay = useLearner((s) => s.streak.lastDay);
  const best = useLearner((s) => Math.max(s.streak.best, s.streak.count));
  const now = useNow();
  const week = streakWeek({ lastDay }, streak, Math.max(now, Date.now()));
  return (
    <section className="streak-card" aria-labelledby="streak-title">
      <div className="streak-card__top">
        <span className="streak-card__flame">
          <StreakFlame streak={streak} size={44} />
        </span>
        <div>
          <h2 id="streak-title" className="streak-card__title">
            {streak > 0 ? `${plural(streak, 'jour', 'jours')} de suite` : 'Pas encore de série'}
          </h2>
          <p className="streak-card__sub">
            {streak > 0 ? `Record : ${plural(best, 'jour', 'jours')}.` : 'Une leçon aujourd’hui lance ta série.'}
          </p>
        </div>
      </div>
      <ol className="streak-week" aria-label="Cette semaine">
        {week.map((d) => (
          <li
            key={d.name}
            className={`streak-week__day${d.done ? ' is-done' : ''}${d.today ? ' is-today' : ''}`}
            aria-label={`${d.name}${d.today ? ' (aujourd’hui)' : ''} : ${d.done ? 'série tenue' : 'pas de leçon'}`}
          >
            <span className="streak-week__label" aria-hidden="true">
              {d.label}
            </span>
            <span className="streak-week__dot" aria-hidden="true">
              {d.done ? <Icon name="check" size={16} strokeWidth={3.4} /> : null}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
