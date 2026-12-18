import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { COURSE_CATALOG } from '../../content/catalog';
import { InstallPrompt } from '../../pwa/InstallPrompt';
import { courseReadiness, localDay } from '../../engine';
import { useLearner } from '../../store';
import { ButtonLink } from '../components/Button';
import { Card } from '../components/Card';
import { Mascot, type MascotMood } from '../components/Mascot';
import { ProgressRing } from '../components/ProgressRing';
import { ReadinessGauge } from '../components/ReadinessGauge';
import { ExamCountdown } from '../components/path/ExamCountdown';
import { JourneyPath } from '../components/path/JourneyPath';
import { StreakCard } from '../components/path/StreakCard';
import { useTodayXp } from '../hooks/dailyXp';
import { localTz, useDisplayStreak } from '../hooks/learner';
import { useCourses, useFirstAvailableSlug, type CourseView } from '../hooks/useCourses';
import { plural } from '../lib/labels';
import { PREF_KEYS, readPref, writePref } from '../lib/prefs';
import { isStreakAtRisk } from '../motion/logic';
import { CATALOGUE } from '../player/routes';
import { startedViews } from '../lib/progress';

const CATALOG_SLUGS = COURSE_CATALOG.map((e) => e.slug);

/** The daily-goal burst plays the first time the goal is seen reached on a given local day. */
function useGoalBurst(reached: boolean): boolean {
  const day = localDay(Date.now(), localTz());
  const [burst] = useState(() => reached && readPref(PREF_KEYS.goalBurst) !== day);
  useEffect(() => {
    if (reached && readPref(PREF_KEYS.goalBurst) !== day) writePref(PREF_KEYS.goalBurst, day);
  }, [reached, day]);
  return burst;
}

function goalSub(reached: boolean, atRisk: boolean, streak: number, missing: number): string {
  if (reached) return 'Tout ce que tu fais maintenant est du bonus.';
  if (atRisk) return `Ta série de ${plural(streak, 'jour', 'jours')} t’attend : une leçon ce soir la garde en vie.`;
  return `Encore ${missing} XP pour l’atteindre. Une leçon en rapporte au moins 10.`;
}

function GoalPanel() {
  const goal = useLearner((s) => s.settings.dailyGoalXp);
  const today = useTodayXp();
  const streak = useDisplayStreak();
  const lastDay = useLearner((s) => s.streak.lastDay);
  const reached = today >= goal;
  const burst = useGoalBurst(reached);
  const atRisk = isStreakAtRisk({ count: streak, lastDay }, today, new Date());
  const mood: MascotMood = reached ? 'happy' : atRisk ? 'sleepy' : 'idle';
  return (
    <Card tone="sky" className="goal" aria-labelledby="goal-title">
      <h1 id="goal-title" className="display display--on-sky goal__title">
        {reached ? 'Objectif atteint, bravo' : 'Ton objectif du jour'}
      </h1>
      <div className="goal__ring">
        <ProgressRing
          value={today}
          max={goal}
          label="Objectif du jour"
          valueText={`${today} XP sur ${goal}`}
          size={112}
          stroke={11}
          burst={burst}
        >
          <span className="ring__value">{today}</span>
          <span className="ring__unit">sur {goal} XP</span>
        </ProgressRing>
      </div>
      <div className="goal__side">
        <p className="goal__sub">{goalSub(reached, atRisk, streak, goal - today)}</p>
        <Mascot mood={mood} size={56} className="goal__mascot" />
      </div>
    </Card>
  );
}

/** No lesson content shipped yet: say so instead of showing an empty path. */
function PreparingCard() {
  return (
    <Card className="continue continue--empty" aria-labelledby="continue-title">
      <h2 id="continue-title" className="section-title">
        Contenu en cours de préparation
      </h2>
      <p className="muted">Les leçons du code de la route arrivent bientôt. Tu peux déjà parcourir les douze thèmes du programme.</p>
      <ButtonLink to="/catalogue" icon="catalogue">
        Voir les thèmes
      </ButtonLink>
    </Card>
  );
}

function ReadinessList({ views }: { views: CourseView[] }) {
  const boxes = useLearner((s) => s.boxes);
  if (views.length === 0) return null;
  return (
    <Card className="readiness" aria-labelledby="readiness-title">
      <h2 id="readiness-title" className="section-title">
        Préparation à l’examen
      </h2>
      <p className="muted small">Estimation calculée sur cet appareil à partir de tes révisions. Ce n’est pas une garantie.</p>
      <div className="readiness__list">
        {views.map((v) => (
          <ReadinessGauge key={v.slug} title={v.title} value={v.course ? courseReadiness(v.course, boxes) : 0} />
        ))}
      </div>
    </Card>
  );
}

export default function Home() {
  const done = useLearner((s) => s.lessonDone);
  const first = useFirstAvailableSlug();
  // The whole programme is one path: every theme is a unit, so every theme body is requested.
  const views = useCourses(CATALOG_SLUGS);
  return (
    <div className="page page--home">
      <ExamCountdown />
      <GoalPanel />
      <StreakCard />
      <InstallPrompt />
      {first === null ? (
        <PreparingCard />
      ) : (
        <section className="path-section" aria-labelledby="path-title">
          <div className="path-section__head">
            <h2 id="path-title" className="section-title">
              Ton parcours
            </h2>
            <Link to={CATALOGUE} className="link-quiet path-section__all">
              Tous les thèmes
            </Link>
          </div>
          <JourneyPath views={views} />
        </section>
      )}
      <ReadinessList views={startedViews(views, done)} />
    </div>
  );
}
