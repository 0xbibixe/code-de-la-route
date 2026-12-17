import type { Lesson } from '../../content/schema';
import { lessonPath } from '../player/routes';
import { chunkUnits, type NodeState } from '../lib/progress';
import { plural } from '../lib/labels';
import { useNewlyUnlocked } from '../motion/hooks';
import { LessonNode } from './LessonNode';
import { Mascot } from './Mascot';

export const UNIT_SIZE = 5;
const ROW = 112;
const BAND_CENTER = 58;
const AMPLITUDE = 26;

/** Gentle zig-zag so the trail winds down the page. */
export const nodeOffset = (i: number): number => Math.round(AMPLITUDE * Math.sin(i * 1.15));

interface Point {
  x: number;
  y: number;
}

function trailPath(points: readonly Point[]): string {
  return points
    .map((p, i) => {
      if (i === 0) return `M${p.x} ${p.y}`;
      const prev = points[i - 1]!;
      const mid = (p.y - prev.y) / 2;
      return `C${prev.x} ${prev.y + mid} ${p.x} ${p.y - mid} ${p.x} ${p.y}`;
    })
    .join(' ');
}

function Trail({ start, states }: { start: number; states: readonly NodeState[] }) {
  const points = states.map((_, k) => ({ x: BAND_CENTER + nodeOffset(start + k), y: ROW / 2 + k * ROW }));
  const lastDone = states.reduce((acc, s, k) => (s === 'done' || s === 'gold' ? k : acc), -1);
  const height = states.length * ROW;
  return (
    <svg className="trail" width={BAND_CENTER * 2} height={height} viewBox={`0 0 ${BAND_CENTER * 2} ${height}`} aria-hidden="true">
      <path className="trail__base" d={trailPath(points)} />
      {lastDone > 0 && <path className="trail__done" d={trailPath(points.slice(0, lastDone + 1))} />}
    </svg>
  );
}

interface CourseTrailProps {
  slug: string;
  lessons: readonly Lesson[];
  states: readonly NodeState[];
}

/** The course path: units of UNIT_SIZE lessons, each a winding trail of lesson nodes. */
export function CourseTrail({ slug, lessons, states }: CourseTrailProps) {
  const nextIndex = states.indexOf('available');
  const unlockedIds = lessons.filter((_, i) => (states[i] ?? 'locked') !== 'locked').map((l) => l.id);
  const fresh = useNewlyUnlocked(`path:${slug}`, unlockedIds);
  return (
    <div className="units">
      {chunkUnits(lessons, UNIT_SIZE).map((unit, u) => {
        const unitStates = states.slice(unit.start, unit.start + unit.items.length);
        const finished = unitStates.filter((s) => s === 'done' || s === 'gold').length;
        const last = unit.start + unit.items.length;
        return (
          <section key={unit.start} className="unit" aria-labelledby={`unit-${u}`}>
            <header className="unit__head">
              <h2 id={`unit-${u}`} className="unit__title">
                Unité {u + 1}
              </h2>
              <p className="unit__meta">
                Leçons {unit.start + 1} à {last}, {finished} sur {plural(unit.items.length, 'terminée', 'terminées')}
              </p>
            </header>
            <div className="unit__body">
              <Trail start={unit.start} states={unitStates} />
              <ol className="nodes" start={unit.start + 1}>
                {unit.items.map((lesson, k) => {
                  const i = unit.start + k;
                  return (
                    <LessonNode
                      key={lesson.id}
                      state={states[i] ?? 'locked'}
                      index={i}
                      title={lesson.title}
                      to={lessonPath(slug, lesson.id)}
                      offset={nodeOffset(i)}
                      isNext={i === nextIndex}
                      unlocking={fresh.has(lesson.id)}
                    />
                  );
                })}
              </ol>
              {nextIndex >= unit.start && nextIndex < last && (
                <Mascot
                  size={56}
                  className="unit__mascot"
                  style={{ top: (nextIndex - unit.start) * ROW + ROW / 2 - 28 }}
                />
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
