import { useParams } from 'react-router-dom';
import { useCourse, useRetryCourse } from '../hooks/useCourses';
import { LessonPlayer } from '../player/LessonPlayer';
import { coursePath, HOME } from '../player/routes';
import { StateCard } from '../player/StateCard';

/** Shown while a course chunk is being fetched (instant when it is precached). */
export function LessonLoading() {
  return (
    <StateCard title="Chargement de la leçon…" backTo={HOME}>
      Un instant, la leçon arrive.
    </StateCard>
  );
}

/** Route wrapper for the lesson route (see routes.ts: /lecon/:slug/:lessonId). `lessonId` is a full id ("slug.2") or an index ("2"). */
export default function LessonPage() {
  const { slug = '', lessonId = '' } = useParams();
  const view = useCourse(slug);
  const retry = useRetryCourse();

  if (!view) {
    return (
      <StateCard title="Cours introuvable" backTo={HOME}>
        Ce cours n’existe pas ou a été déplacé.
      </StateCard>
    );
  }
  if (view.status === 'pending') return <LessonLoading />;
  if (view.status === 'error') {
    return (
      <StateCard title="Contenu indisponible" backTo={HOME} onRetry={() => retry(view.slug)}>
        Impossible de charger ce cours pour le moment. Vérifiez votre connexion puis réessayez.
      </StateCard>
    );
  }
  const course = view.course;
  if (!course) {
    return (
      <StateCard title="Pas encore de contenu" backTo={HOME}>
        Les leçons arrivent bientôt. Revenez un peu plus tard.
      </StateCard>
    );
  }
  const lesson = course.lessons.find((l) => l.id === lessonId || l.id === `${slug}.${lessonId}`);
  if (!lesson) {
    return (
      <StateCard title="Leçon introuvable" backTo={coursePath(course.slug)} backLabel="Retour au cours">
        Cette leçon n’existe pas dans « {course.title} ».
      </StateCard>
    );
  }
  return <LessonPlayer key={lesson.id} course={course} lesson={lesson} />;
}
