import { useEffect, useState } from 'react';
import type { Course, Lesson, Question } from '../../content/schema';
import { arrange, SESSION_SIZE } from '../../engine/session';
import { useLearner } from '../../store/useLearner';
import { slugOfId } from '../hooks/courseStore';
import { useCourses, type CourseView } from '../hooks/useCourses';
import { LessonPlayer } from '../player/LessonPlayer';
import { HOME } from '../player/routes';
import { StateCard } from '../player/StateCard';

const REVIEW_LESSON_ID = 'review';

function dueQuestions(courses: readonly Course[], due: readonly string[]): Question[] {
  const byId = new Map(courses.flatMap((c) => c.lessons.flatMap((l) => l.questions)).map((q) => [q.id, q]));
  const found = due.flatMap((id) => byId.get(id) ?? []);
  return arrange(found.slice(0, SESSION_SIZE));
}

const reviewLesson = (questions: Question[]): Lesson => ({
  id: REVIEW_LESSON_ID,
  title: 'Révision',
  summary: 'Questions à revoir aujourd’hui.',
  keyPoints: [],
  questions,
});

const loadedCourses = (views: readonly CourseView[]): Course[] => views.flatMap((v) => (v.course ? [v.course] : []));

/**
 * Spaced-review session across lessons, most overdue questions first (see dueQuestionIds); ids no
 * longer in the content are skipped. Always practice mode: no XP, no heart lost, never writes lessonDone.
 */
export default function Review() {
  // Due ids are read once: the session must not reshuffle while it is being played.
  const [due] = useState(() => useLearner.getState().dueIds());
  const slugs = [...new Set(due.map(slugOfId))];
  const views = useCourses(slugs);
  const settled = !views.some((v) => slugs.includes(v.slug) && v.status === 'pending');
  const [questions, setQuestions] = useState<Question[] | null>(() =>
    settled ? dueQuestions(loadedCourses(views), due) : null,
  );
  useEffect(() => {
    if (settled && questions === null) setQuestions(dueQuestions(loadedCourses(views), due));
  }, [settled, questions, views, due]);

  if (questions === null) {
    return (
      <StateCard title="Préparation de la révision…" backTo={HOME} backLabel="Retour à l’accueil">
        Un instant, les questions arrivent.
      </StateCard>
    );
  }
  if (questions.length === 0) {
    return (
      <StateCard title="Rien à réviser" backTo={HOME} backLabel="Retour à l’accueil">
        Tu es à jour. Les questions à revoir apparaîtront ici quand elles seront dues.
      </StateCard>
    );
  }
  return <LessonPlayer course={null} lesson={reviewLesson(questions)} questions={questions} practice backTo={HOME} />;
}
