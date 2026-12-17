import type { Lesson, Track } from '../../content/schema';
import type { NodeState } from '../lib/progress';
import { UnitTrail } from './path/UnitTrail';

export { nodeOffset } from './path/UnitTrail';

interface CourseTrailProps {
  slug: string;
  lessons: readonly Lesson[];
  states: readonly NodeState[];
  /** Unit number shown on the chest label (the theme number). */
  unit?: number;
  /** Track colour of the theme. */
  track?: Track;
}

/** The course path page: this theme's lessons as one winding trail, closed by its reward chest. */
export function CourseTrail({ slug, lessons, states, unit = 1, track }: CourseTrailProps) {
  return (
    <div className="units" data-track={track}>
      <UnitTrail slug={slug} unit={unit} lessons={lessons} states={states} currentIndex={states.indexOf('available')} />
    </div>
  );
}
