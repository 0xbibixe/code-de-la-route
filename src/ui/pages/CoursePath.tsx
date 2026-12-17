import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { courseReadiness } from '../../engine';
import { useLearner } from '../../store';
import { GoldBadge, Badge } from '../components/Badge';
import { Button, ButtonLink, ExternalButton } from '../components/Button';
import { Sheet } from '../components/Sheet';
import { Card } from '../components/Card';
import { CourseTrail } from '../components/CourseTrail';
import { Icon } from '../components/Icon';
import { LoadingMascot } from '../components/LoadingMascot';
import { Mascot } from '../components/Mascot';
import { ReadinessGauge } from '../components/ReadinessGauge';
import { TrackEmblem } from '../components/TrackEmblem';
import { markPassed, unmarkPassed } from '../hooks/learner';
import { useCourse, useCourses, useRetryCourse, type CourseView } from '../hooks/useCourses';
import { formatDuration, LEVEL_LABELS, plural, TRACK_LABELS } from '../lib/labels';
import { doneCount, lessonStates } from '../lib/progress';
import { trackEmblemState } from '../motion/logic';

function QuizPanel({ view }: { view: CourseView }) {
  const passed = useLearner((s) => view.slug in s.coursePassed);
  const [confirming, setConfirming] = useState(false);
  if (!view.hasQuiz) {
    return (
      <Card className="quiz" aria-labelledby="quiz-title">
        <h2 id="quiz-title" className="section-title">
          Sur Claude Academy
        </h2>
        <p className="muted small">Ce cours n’a pas de quiz officiel. Tu peux le suivre en entier sur le site.</p>
        <ExternalButton href={view.url} block>
          Ouvrir le cours
        </ExternalButton>
      </Card>
    );
  }
  return (
    <Card className={`quiz${passed ? ' quiz--passed' : ''}`} aria-labelledby="quiz-title">
      <div className="quiz__head">
        {passed ? <GoldBadge /> : <Icon name="trophy" size={32} className="quiz__icon" />}
        <div>
          <h2 id="quiz-title" className="section-title">
            {passed ? 'Quiz officiel réussi' : 'Quiz officiel'}
          </h2>
          <p className="muted small">
            {passed
              ? view.hasBadge
                ? 'Bravo ! Si ce cours délivre un badge, tu le retrouveras sur ton compte Claude Academy.'
                : 'Bravo pour ce cours terminé.'
              : 'Le quiz se passe sur Claude Academy, dans un nouvel onglet.'}
          </p>
        </div>
        {passed ? <Mascot mood="proud" size={64} className="quiz__mascot" /> : null}
      </div>
      <ExternalButton href={view.url} variant={passed ? 'secondary' : 'accent'} block>
        Passer le quiz officiel
      </ExternalButton>
      <button
        type="button"
        className="toggle"
        aria-pressed={passed}
        onClick={() => (passed ? unmarkPassed(view.slug) : setConfirming(true))}
      >
        <span className="toggle__box" aria-hidden="true">
          {passed && <Icon name="check" size={16} />}
        </span>
        J’ai réussi le quiz officiel
      </button>
      <p className="fine">
        Déclaration locale, enregistrée sur cet appareil : rien n’est envoyé à Anthropic ni synchronisé avec ton compte
        Claude Academy.
      </p>
      <Sheet
        open={confirming}
        title="Tu as bien réussi le quiz officiel ?"
        onClose={() => setConfirming(false)}
        actions={
          <>
            <Button variant="secondary" onClick={() => setConfirming(false)}>
              Pas encore
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                markPassed(view.slug);
                setConfirming(false);
              }}
            >
              Oui, je l’ai réussi
            </Button>
          </>
        }
      >
        <p>
          Le cours passera en or et les succès associés seront débloqués. Décocher plus tard ne retire pas les succès
          déjà obtenus.
        </p>
      </Sheet>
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
        Catalogue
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
        <Badge icon="clock">{formatDuration(view.durationMin)}</Badge>
        <Badge icon="book">{plural(view.lessonCountOfficial, 'leçon officielle', 'leçons officielles')}</Badge>
      </p>
    </header>
  );
}

function ComingSoon({ view }: { view: CourseView }) {
  return (
    <Card tone="sunk" className="soon">
      <Mascot mood="thinking" size={64} />
      <div>
        <h2 className="section-title">Contenu bientôt disponible</h2>
        <p className="muted">
          Les leçons de « {view.title} » sont en préparation. En attendant, tu peux suivre le cours sur Claude Academy.
        </p>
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
        <h1 className="display">Cours introuvable</h1>
        <p className="muted">Ce lien ne correspond à aucun cours du catalogue.</p>
        <ButtonLink to="/catalogue" icon="catalogue">
          Voir le catalogue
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
            <Card className="course-progress" aria-label="Ta progression dans ce cours">
              <p className="course-progress__count">
                <strong>{n}</strong> sur {plural(lessons.length, 'leçon terminée', 'leçons terminées')}
              </p>
              {view.course.partial && <p className="fine">Contenu partiel : certaines leçons demandent une connexion sur le site.</p>}
              <ReadinessGauge title="Préparation au quiz" value={courseReadiness(view.course, boxes)} />
            </Card>
          )}
        <div className="course-main">
          {lessons.length > 0 ? (
            <CourseTrail slug={view.slug} lessons={lessons} states={states} />
          ) : view.status === 'pending' ? (
            <LoadingMascot text="Chargement des leçons…" />
          ) : view.status === 'error' ? (
            <LoadError slug={view.slug} />
          ) : (
            <ComingSoon view={view} />
          )}
        </div>
        {/* The official quiz is the trail's destination: after the path on mobile, beside it on desktop. */}
        <QuizPanel view={view} />
      </div>
    </div>
  );
}
