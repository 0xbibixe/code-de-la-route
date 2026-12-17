import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { InstallPrompt } from '../../pwa/InstallPrompt';
import { courseReadiness, localDay } from '../../engine';
import { useLearner } from '../../store';
import { ButtonLink } from '../components/Button';
import { Card } from '../components/Card';
import { Mascot, type MascotMood } from '../components/Mascot';
import { ProgressRing } from '../components/ProgressRing';
import { ReadinessGauge } from '../components/ReadinessGauge';
import { StreakFlame } from '../components/StreakFlame';
import { TrackEmblem } from '../components/TrackEmblem';
import { useTodayXp } from '../hooks/dailyXp';
import { localTz, useDisplayStreak } from '../hooks/learner';
import { slugOfId } from '../hooks/courseStore';
import { useCourses, useFirstAvailableSlug, type CourseView } from '../hooks/useCourses';
import { plural, TRACK_LABELS } from '../lib/labels';
import { PREF_KEYS, readPref, writePref } from '../lib/prefs';
import { isStreakAtRisk, trackEmblemState } from '../motion/logic';
import { coursePath, EXAM, lessonPath } from '../player/routes';
import { currentCourseView, doneCount, nextLessonIndex, startedViews } from '../lib/progress';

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
          size={136}
          burst={burst}
        >
          <span className="ring__value">{today}</span>
          <span className="ring__unit">sur {goal} XP</span>
        </ProgressRing>
      </div>
      <div className="goal__side">
        <p className="goal__sub">{goalSub(reached, atRisk, streak, goal - today)}</p>
        <Mascot mood={mood} size={64} className="goal__mascot" />
      </div>
    </Card>
  );
}

function ContinueCard({
  view,
  views,
  loading,
  hasContent,
}: {
  view: CourseView | null;
  views: readonly CourseView[];
  loading: boolean;
  hasContent: boolean;
}) {
  const done = useLearner((s) => s.lessonDone);
  const passed = useLearner((s) => s.coursePassed);
  const achievements = useLearner((s) => s.achievements);
  if (view?.course == null && loading) {
    return (
      <Card className="continue" aria-labelledby="continue-title" aria-busy="true">
        <h2 id="continue-title" className="section-title">
          Ton prochain pas
        </h2>
        <div className="continue__head">
          <Mascot mood="thinking" size={48} />
          <p className="muted" role="status">
            Chargement du thème…
          </p>
        </div>
      </Card>
    );
  }
  if (view?.course == null && !hasContent) {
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
  if (view?.course == null) {
    return (
      <Card className="continue continue--empty" aria-labelledby="continue-title">
        <h2 id="continue-title" className="section-title">
          Par où commencer ?
        </h2>
        <p className="muted">Douze thèmes couvrent tout le programme de l’examen du code. Choisis-en un pour ouvrir ton sentier.</p>
        <ButtonLink to="/catalogue" icon="catalogue">
          Choisir un thème
        </ButtonLink>
      </Card>
    );
  }
  const { lessons } = view.course;
  const next = nextLessonIndex(lessons, done);
  const n = doneCount(lessons, done);
  const lesson = next === null ? null : lessons[next];
  return (
    <Card className="continue" aria-labelledby="continue-title">
      <div className="continue__head">
        <TrackEmblem
          track={view.track}
          state={trackEmblemState(view.track, views, done, passed, achievements)}
          label={TRACK_LABELS[view.track]}
          size={44}
        />
        <p className="continue__course">
          <Link to={coursePath(view.slug)} className="link-quiet">
            {view.title}
          </Link>
        </p>
      </div>
      <h2 id="continue-title" className="continue__lesson">
        {lesson ? lesson.title : 'Toutes les leçons sont faites'}
      </h2>
      <div className="continue__progress">
        <div className="bar" aria-hidden="true">
          <span className="bar__fill" style={{ width: `${(100 * n) / lessons.length}%` }} />
        </div>
        <span className="muted small">
          {n} sur {plural(lessons.length, 'leçon', 'leçons')}
        </span>
      </div>
      {lesson && next !== null ? (
        <ButtonLink
          to={lessonPath(view.slug, lesson.id)}
          icon="play"
          block
          aria-label={`${n === 0 ? 'Commencer' : 'Continuer'} : ${lesson.title}`}
        >
          {n === 0 ? 'Commencer' : 'Continuer'}
        </ButtonLink>
      ) : (
        <ButtonLink to={coursePath(view.slug)} variant="secondary" icon="trophy" block>
          Voir le thème
        </ButtonLink>
      )}
    </Card>
  );
}

/** Entry to the mock exam, with the last score once one has been taken. */
function ExamTeaser() {
  const last = useLearner((s) => s.exams[s.exams.length - 1]);
  return (
    <Card className="exam-teaser" aria-labelledby="exam-teaser-title">
      <h2 id="exam-teaser-title" className="section-title">
        Examen blanc
      </h2>
      <p className="muted">
        {last
          ? `Dernier score : ${last.score}/${last.total}. 40 questions, 35 bonnes réponses minimum.`
          : '40 questions dans les conditions de l’examen. Il faut 35 bonnes réponses pour réussir.'}
      </p>
      <ButtonLink to={EXAM} variant="secondary" icon="trophy" block>
        {last ? 'Repasser un examen blanc' : 'Tenter un examen blanc'}
      </ButtonLink>
    </Card>
  );
}

function StreakRow() {
  const streak = useDisplayStreak();
  const best = useLearner((s) => Math.max(s.streak.best, s.streak.count));
  return (
    <Card className="streak" aria-labelledby="streak-title">
      <span className="streak__icon">
        <StreakFlame streak={streak} size={30} />
      </span>
      <div>
        <h2 id="streak-title" className="streak__title">
          {streak > 0 ? `${plural(streak, 'jour', 'jours')} de suite` : 'Pas encore de série'}
        </h2>
        <p className="muted small">
          {streak > 0 ? `Record : ${plural(best, 'jour', 'jours')}.` : 'Une leçon aujourd’hui lance ta série.'}
        </p>
      </div>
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
  // Only the themes Home shows are loaded: the ones started, plus the default first theme.
  const wanted = [...Object.keys(done).map(slugOfId), ...(first ? [first] : [])];
  const views = useCourses(wanted);
  const current = currentCourseView(views, done);
  const loading = views.some((v) => wanted.includes(v.slug) && v.status === 'pending');
  return (
    <div className="page page--home">
      <GoalPanel />
      <div className="home-grid">
        <ContinueCard view={current} views={views} loading={loading} hasContent={first !== null} />
        <ExamTeaser />
        <InstallPrompt />
        <StreakRow />
        <ReadinessList views={startedViews(views, done)} />
      </div>
    </div>
  );
}
