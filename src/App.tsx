import { lazy, Suspense } from 'react';
import { HashRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
import { PwaToast } from './pwa/PwaToast';
import { useLearner } from './store';
import { AppLayout } from './ui/components/AppLayout';
import { ButtonLink } from './ui/components/Button';
import { LoadingMascot } from './ui/components/LoadingMascot';
import { Mascot } from './ui/components/Mascot';
import { DailyBaselineKeeper } from './ui/hooks/dailyXp';
import { IdPruner } from './ui/hooks/idPruning';
import { CoursesProvider, useCourse } from './ui/hooks/useCourses';
import { lessonStates } from './ui/lib/progress';
import { CATALOGUE, COURSE_ROUTE, coursePath, EXAM, EXAM_PLAY, GALLERY, LESSON_ROUTE, QUESTS, REVIEW } from './ui/player/routes';
import Achievements from './ui/pages/Achievements';
import Catalogue from './ui/pages/Catalogue';
import CoursePath from './ui/pages/CoursePath';
import Exam from './ui/pages/Exam';
import ExamPlay from './ui/pages/ExamPlay';
import Home from './ui/pages/Home';
import LessonPage, { LessonLoading } from './ui/pages/LessonPage';
import Profile from './ui/pages/Profile';
import Quests from './ui/pages/Quests';
import Review from './ui/pages/Review';
import Settings from './ui/pages/Settings';

/** The gallery (scenes, clips, signs, artwork) is its own chunk: it never weighs on the first load. */
const Gallery = lazy(() => import('./ui/pages/Gallery'));

function NotFound() {
  return (
    <div className="page empty">
      <Mascot mood="sad" size={96} />
      <h1 className="display">Page introuvable</h1>
      <p className="muted">Ce lien ne mène nulle part dans Permis Pocket.</p>
      <ButtonLink to="/" icon="path">
        Revenir à l’accueil
      </ButtonLink>
    </div>
  );
}

/**
 * Deep-link guard: a locked lesson (previous one not done) sends the learner back to the course
 * path. Unknown courses or lessons are left to the player's own not-found states.
 */
function LessonGate() {
  const { slug = '', lessonId = '' } = useParams();
  const view = useCourse(slug);
  const done = useLearner((s) => s.lessonDone);
  // Wait for the course body before deciding, so a locked lesson never flashes the player.
  if (view?.status === 'pending') return <LessonLoading />;
  const lessons = view?.course?.lessons ?? [];
  const index = lessons.findIndex((l) => l.id === lessonId || l.id === `${slug}.${lessonId}`);
  if (index >= 0 && lessonStates(lessons, done)[index] === 'locked') {
    return <Navigate to={coursePath(slug)} replace />;
  }
  return <LessonPage />;
}

/** Route table, router-agnostic so tests can mount it in a MemoryRouter. */
export function AppRoutes() {
  return (
    <>
      <DailyBaselineKeeper />
      <Routes>
        {/* The player screens are full screen with their own header: no tab bar or HUD. */}
        <Route path={LESSON_ROUTE} element={<LessonGate />} />
        <Route path={REVIEW} element={<Review />} />
        <Route path={EXAM_PLAY} element={<ExamPlay />} />
        <Route element={<AppLayout />}>
          <Route index element={<Home />} />
          <Route path={CATALOGUE} element={<Catalogue />} />
          <Route path={EXAM} element={<Exam />} />
          <Route path={COURSE_ROUTE} element={<CoursePath />} />
          <Route path={QUESTS} element={<Quests />} />
          <Route path="/profil" element={<Profile />} />
          <Route path="/succes" element={<Achievements />} />
          <Route path="/reglages" element={<Settings />} />
          <Route
            path={GALLERY}
            element={
              <Suspense fallback={<LoadingMascot text="Chargement de la galerie…" />}>
                <Gallery />
              </Suspense>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <CoursesProvider>
      <IdPruner />
      <HashRouter>
        <AppRoutes />
      </HashRouter>
      <PwaToast />
    </CoursesProvider>
  );
}
