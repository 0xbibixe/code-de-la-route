import { useLearner } from '../../store';
import { Mascot } from '../components/Mascot';
import { useTodayXp } from '../hooks/dailyXp';
import { localTz, useNow } from '../hooks/learner';
import { localDay } from '../../engine';
import { msUntilMidnight } from '../hooks/dailyXp';
import {
  DAILY_QUEST_REWARD_XP,
  nextWeekStart,
  perfectLessonsThisWeek,
  WEEKLY_QUEST_REWARD_XP,
  WEEKLY_TARGET,
  weekKey,
  type QuestView,
} from '../lib/quests';
import { claimDaily, claimWeekly, useRewards } from '../lib/rewards';
import { ChestArt } from '../components/path/ChestArt';
import { QuestsCard, QuestTimer } from './QuestsCard';
import '../../styles/path.css';

const UPCOMING = [
  { id: 'unit', title: 'Termine une unité en entier', days: 2 },
  { id: 'exam', title: 'Réussis un examen blanc', days: 4 },
] as const;

export default function Quests() {
  const goal = useLearner((s) => s.settings.dailyGoalXp);
  const done = useLearner((s) => s.lessonDone);
  const today = useTodayXp();
  const rewards = useRewards();
  const now = Math.max(useNow(), Date.now());
  const day = localDay(now, localTz());
  const week = weekKey(now);

  const daily: QuestView = {
    id: 'daily',
    title: `Gagne ${goal} XP`,
    value: today,
    target: goal,
    rewardXp: DAILY_QUEST_REWARD_XP,
    msLeft: msUntilMidnight(now, localTz()),
  };
  const weekly: QuestView = {
    id: 'weekly',
    title: `Fais ${WEEKLY_TARGET} leçons parfaites`,
    value: perfectLessonsThisWeek(done, now),
    target: WEEKLY_TARGET,
    rewardXp: WEEKLY_QUEST_REWARD_XP,
    msLeft: nextWeekStart(now) - now,
  };

  return (
    <div className="page page--quests">
      <header className="quests__hero">
        <div>
          <h1 className="display quests__title">Quêtes</h1>
          <p className="quests__lead">Relève les défis du jour et de la semaine, ouvre les coffres.</p>
        </div>
        <Mascot mood="happy" size={88} className="quests__mascot" />
      </header>

      <section className="quests__section" aria-labelledby="quests-daily">
        <div className="quests__head">
          <h2 id="quests-daily" className="quests__kicker">
            Quête du jour
          </h2>
          <QuestTimer ms={daily.msLeft} />
        </div>
        <QuestsCard quest={daily} claimed={rewards.daily === day} onClaim={() => claimDaily(day, daily.rewardXp)} />
      </section>

      <section className="quests__section" aria-labelledby="quests-weekly">
        <div className="quests__head">
          <h2 id="quests-weekly" className="quests__kicker">
            Quête de la semaine
          </h2>
          <QuestTimer ms={weekly.msLeft} />
        </div>
        <QuestsCard quest={weekly} claimed={rewards.weekly === week} onClaim={() => claimWeekly(week, weekly.rewardXp)} />
      </section>

      <section className="quests__section" aria-labelledby="quests-soon">
        <h2 id="quests-soon" className="quests__kicker">
          À venir
        </h2>
        <ul className="quests__soon">
          {UPCOMING.map((q) => (
            <li key={q.id} className="quest quest--soon" data-testid="quest-soon">
              <div className="quest__main">
                <p className="quest__title">Disponible dans {q.days} jours</p>
                <p className="quest__hint">{q.title}</p>
              </div>
              <span className="quest__chest quest__chest--locked">
                <ChestArt size={44} />
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
