import { useId } from 'react';
import { Link } from 'react-router-dom';
import { coursePath } from '../player/routes';
import type { LessonRecord } from '../../engine/types';
import type { CourseView } from '../hooks/useCourses';
import { formatDuration, LEVEL_LABELS, plural } from '../lib/labels';
import { doneCount } from '../lib/progress';
import { Badge } from './Badge';
import { Icon } from './Icon';

interface CourseCardProps {
  view: CourseView;
  done: Readonly<Record<string, LessonRecord>>;
  passed: boolean;
}

function Progress({ view, done }: Pick<CourseCardProps, 'view' | 'done'>) {
  const lessons = view.course?.lessons ?? [];
  // Reserve the row while the course body loads so cards do not jump.
  if (view.status === 'pending') return <p className="course-card__soon" aria-hidden="true">&nbsp;</p>;
  if (lessons.length === 0) return <p className="course-card__soon">Contenu bientôt disponible</p>;
  const n = doneCount(lessons, done);
  return (
    <div className="course-card__progress">
      <div className="bar" aria-hidden="true">
        <span className="bar__fill" style={{ width: `${(100 * n) / lessons.length}%` }} />
      </div>
      <span className="course-card__count">
        {n} sur {plural(lessons.length, 'leçon', 'leçons')}
      </span>
    </div>
  );
}

export function CourseCard({ view, done, passed }: CourseCardProps) {
  const titleId = useId();
  return (
    <article className="course-card" aria-labelledby={titleId}>
      <Link to={coursePath(view.slug)} className="course-card__link">
        <h3 id={titleId} className="course-card__title">
          {view.title}
        </h3>
        <p className="course-card__meta">
          <span className="meta">
            <Icon name="clock" size={16} />
            <span>{formatDuration(view.durationMin)}</span>
          </span>
          <span className="meta">
            <Icon name="book" size={16} />
            <span>{plural(view.lessonCountOfficial, 'leçon', 'leçons')}</span>
          </span>
          <span className="meta">{LEVEL_LABELS[view.level]}</span>
        </p>
        <Progress view={view} done={done} />
        {(view.hasQuiz || view.hasBadge || passed) && (
          <p className="course-card__chips">
            {passed && (
              <Badge tone="gold" icon="star">
                Réussi
              </Badge>
            )}
            {view.hasQuiz && <Badge tone="primary">Quiz officiel</Badge>}
            {view.hasBadge && <Badge tone="accent" icon="medal">Badge</Badge>}
          </p>
        )}
      </Link>
    </article>
  );
}
