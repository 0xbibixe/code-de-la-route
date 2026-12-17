import { useEffect } from 'react';
import { useLearner } from '../../../store';
import type { CourseView } from '../../hooks/useCourses';
import { currentCourseView, doneCount, lessonStates, nextLessonIndex } from '../../lib/progress';
import { LoadingMascot } from '../LoadingMascot';
import { ExamNode } from './ExamNode';
import { UnitBanner } from './UnitBanner';
import { UnitTrail } from './UnitTrail';

type Done = ReturnType<typeof useLearner.getState>['lessonDone'];

/** The course the learner continues: the latest one with a lesson left, else the first with a lesson left. */
export function currentUnitSlug(views: readonly CourseView[], done: Done): string | null {
  const hasNext = (v: CourseView) => v.course !== null && nextLessonIndex(v.course.lessons, done) !== null;
  const latest = currentCourseView(views, done);
  if (latest && hasNext(latest)) return latest.slug;
  return views.find(hasNext)?.slug ?? null;
}

function UnitBody({ view, unit, current, done }: { view: CourseView; unit: number; current: boolean; done: Done }) {
  if (view.course && view.course.lessons.length > 0) {
    const lessons = view.course.lessons;
    const states = lessonStates(lessons, done);
    return (
      <UnitTrail
        slug={view.slug}
        unit={unit}
        lessons={lessons}
        states={states}
        currentIndex={current ? states.indexOf('available') : -1}
      />
    );
  }
  if (view.status === 'pending') return <LoadingMascot text="Chargement des leçons…" />;
  if (view.status === 'error') return <p className="unit__note">Leçons indisponibles pour le moment, réessaie plus tard.</p>;
  return <p className="unit__note">Les leçons de ce thème arrivent bientôt.</p>;
}

/** The whole programme as one continuous path: every theme is a unit with its sticky banner, nodes and chest. */
export function JourneyPath({ views }: { views: readonly CourseView[] }) {
  const done = useLearner((s) => s.lessonDone);
  const last = useLearner((s) => s.exams[s.exams.length - 1]);
  const currentSlug = currentUnitSlug(views, done);
  const started = Object.keys(done).length > 0;

  // Bring the current lesson into view once, when resuming a path already begun.
  const ready = currentSlug !== null && views.some((v) => v.slug === currentSlug && v.course !== null);
  useEffect(() => {
    if (!started || !ready) return;
    document.querySelector('.node--next')?.scrollIntoView?.({ block: 'center' });
    // Only when the current unit first becomes available, not on every lesson state change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, currentSlug]);

  return (
    <div className="journey" data-testid="journey">
      {views.map((view, u) => {
        const lessons = view.course?.lessons ?? [];
        return (
          <section key={view.slug} className="unit" data-track={view.track} aria-labelledby={`unit-${view.slug}`}>
            <UnitBanner
              slug={view.slug}
              unit={u + 1}
              track={view.track}
              title={view.title}
              done={doneCount(lessons, done)}
              total={lessons.length}
            />
            <UnitBody view={view} unit={u + 1} current={view.slug === currentSlug} done={done} />
          </section>
        );
      })}
      <ExamNode lastScore={last ? { score: last.score, total: last.total } : null} />
    </div>
  );
}
