import { Link, useParams } from 'react-router-dom';
import { courseReadiness } from '../../engine';
import { useLearner } from '../../store';
import { GoldBadge, Badge } from '../components/Badge';
import { ButtonLink, Button } from '../components/Button';
import { Card } from '../components/Card';
import { CourseTrail } from '../components/CourseTrail';
import { Icon } from '../components/Icon';
import { LoadingMascot } from '../components/LoadingMascot';
import { Mascot } from '../components/Mascot';
import { ReadinessGauge } from '../components/ReadinessGauge';
import { TrackEmblem } from '../components/TrackEmblem';
import { useCourse, useCourses, useRetryCourse, type CourseView } from '../hooks/useCourses';
import { LEVEL_LABELS, plural, TRACK_LABELS } from '../lib/labels';
import { doneCount, lessonStates } from '../lib/progress';
import { trackEmblemState } from '../motion/logic';

/** Theme status: finished (all lessons done, shown in gold) or the mock exam teaser. */
function ExamPanel({ view }: { view: CourseView }) {
  const passed = useLearner((s) => view.slug in s.coursePassed);
  return (
    <Card className={`quiz${passed ? ' quiz--passed' : ''}`} aria-labelledby="quiz-title">
      <div className="quiz__head">
        {passed ? <GoldBadge /> : <Icon name="trophy" size={32} className="quiz__icon" />}
        <div>
          <h2 id="quiz-title" className="section-title">
            {passed ? 'Thème terminé' : 'Examen blanc'}
          </h2>
          <p className="muted small">
            {passed
              ? 'Bravo, tu as terminé toutes les leçons de ce thème. Continue à réviser tes erreurs pour tout retenir.'
              : 'Termine toutes les leçons du thème, puis mets-toi en conditions d’examen (bientôt disponible).'}
          </p>
        </div>
        {passed ? <Mascot mood="proud" size={64} className="quiz__mascot" /> : null}
      </div>
    </Card>
  );
}

function CourseHeader({ view }: { view: CourseView }) {
  const views = useCourses();
  const done = useLearner((s) => s.lessonDone);
  const passed = useLearner((s) => s.coursePassed);
  const achievements = useLearner((s) => s.achievements);
  return (
    <header className="course-head">
      <Link to="/catalogue" className="back-link">
        <Icon name="back" size={20} />
        Thèmes
      </Link>
      <div className="course-head__row">
        <TrackEmblem
          track={view.track}
          state={trackEmblemState(view.track, views, done, passed, achievements)}
          label={TRACK_LABELS[view.track]}
          size={56}
        />
        <h1 className="display course-head__title">{view.title}</h1>
      </div>
      <p className="course-head__chips">
        <Badge tone="primary">{TRACK_LABELS[view.track]}</Badge>
        <Badge>{LEVEL_LABELS[view.level]}</Badge>
        <Badge icon="book">Thème {view.theme}</Badge>
      </p>
    </header>
  );
}

function ComingSoon({ view }: { view: CourseView }) {
  return (
    <Card tone="sunk" className="soon">
      <Mascot mood="thinking" size={64} />
      <div>
        <h2 className="section-title">Contenu en cours de préparation</h2>
        <p className="muted">Les leçons de « {view.title} » arrivent bientôt. Reviens un peu plus tard.</p>
      </div>
    </Card>
  );
}

/** The course chunk failed to load (offline, flaky network): say so and offer a retry. */
function LoadError({ slug }: { slug: string }) {
  const retry = useRetryCourse();
  return (
    <Card tone="sunk" className="soon" role="alert">
      <Mascot mood="sad" size={64} />
      <div>
        <h2 className="section-title">Leçons indisponibles</h2>
        <p className="muted">Impossible de charger les leçons pour le moment. Vérifie ta connexion puis réessaie.</p>
        <Button variant="secondary" onClick={() => retry(slug)}>
          Réessayer
        </Button>
      </div>
    </Card>
  );
}

export default function CoursePath() {
  const { slug } = useParams();
  const view = useCourse(slug);
  const done = useLearner((s) => s.lessonDone);
  const boxes = useLearner((s) => s.boxes);

  if (!view) {
    return (
      <div className="page empty">
        <Mascot mood="sad" size={96} />
        <h1 className="display">Thème introuvable</h1>
        <p className="muted">Ce lien ne correspond à aucun thème du programme.</p>
        <ButtonLink to="/catalogue" icon="catalogue">
          Voir les thèmes
        </ButtonLink>
      </div>
    );
  }

  const lessons = view.course?.lessons ?? [];
  const states = lessonStates(lessons, done);
  const n = doneCount(lessons, done);

  return (
    <div className="page page--course">
      <CourseHeader view={view} />
      <div className="course-layout">
        {view.course && lessons.length > 0 && (
            <Card className="course-progress" aria-label="Ta progression dans ce thème">
              <p className="course-progress__count">
                <strong>{n}</strong> sur {plural(lessons.length, 'leçon terminée', 'leçons terminées')}
              </p>
              <ReadinessGauge title="Préparation à l’examen" value={courseReadiness(view.course, boxes)} />
            </Card>
          )}
        <div className="course-main">
          {lessons.length > 0 ? (
            <CourseTrail slug={view.slug} lessons={lessons} states={states} unit={view.theme} track={view.track} />
          ) : view.status === 'pending' ? (
            <LoadingMascot text="Chargement des leçons…" />
          ) : view.status === 'error' ? (
            <LoadError slug={view.slug} />
          ) : (
            <ComingSoon view={view} />
          )}
        </div>
        {/* The mock exam teaser closes the trail: after the path on mobile, beside it on desktop. */}
        <ExamPanel view={view} />
      </div>
    </div>
  );
}
