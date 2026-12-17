import type { Lesson } from '../../../content/schema';
import { lessonPath } from '../../player/routes';
import type { NodeState } from '../../lib/progress';
import { useRewards } from '../../lib/rewards';
import { useNewlyUnlocked } from '../../motion/hooks';
import { LessonNode } from '../LessonNode';
import { Mascot } from '../Mascot';
import { ChestNode, type ChestState } from './ChestNode';
import '../../../styles/path.css';

export const ROW = 124;
const BAND_CENTER = 58;
const AMPLITUDE = 26;

/** Gentle zig-zag so the trail winds down the page. */
export const nodeOffset = (i: number): number => Math.round(AMPLITUDE * Math.sin(i * 1.15));

interface Point {
  x: number;
  y: number;
}

export function trailPath(points: readonly Point[]): string {
  return points
    .map((p, i) => {
      if (i === 0) return `M${p.x} ${p.y}`;
      const prev = points[i - 1]!;
      const mid = (p.y - prev.y) / 2;
      return `C${prev.x} ${prev.y + mid} ${p.x} ${p.y - mid} ${p.x} ${p.y}`;
    })
    .join(' ');
}

const isDone = (s: NodeState): boolean => s === 'done' || s === 'gold';

/** A chest opens once every lesson of its unit is done; it is remembered once opened. */
export function chestState(states: readonly NodeState[], opened: boolean): ChestState {
  if (!states.every(isDone) || states.length === 0) return 'locked';
  return opened ? 'opened' : 'ready';
}

function Trail({ states, rows }: { states: readonly NodeState[]; rows: number }) {
  const points = Array.from({ length: rows }, (_, k) => ({ x: BAND_CENTER + nodeOffset(k), y: ROW / 2 + k * ROW }));
  const lastDone = states.reduce((acc, s, k) => (isDone(s) ? k : acc), -1);
  const height = rows * ROW;
  return (
    <svg className="trail" width={BAND_CENTER * 2} height={height} viewBox={`0 0 ${BAND_CENTER * 2} ${height}`} aria-hidden="true">
      <path className="trail__base" d={trailPath(points)} />
      {lastDone > 0 && <path className="trail__done" d={trailPath(points.slice(0, lastDone + 1))} />}
    </svg>
  );
}

interface UnitTrailProps {
  slug: string;
  /** 1-based unit number, for the chest label. */
  unit: number;
  lessons: readonly Lesson[];
  states: readonly NodeState[];
  /** Index (in this unit) of the learner's current lesson, or -1 when it is elsewhere. */
  currentIndex: number;
}

/** One theme as a winding trail of lesson nodes closed by a reward chest, with the mascot beside the current node. */
export function UnitTrail({ slug, unit, lessons, states, currentIndex }: UnitTrailProps) {
  const unlockedIds = lessons.filter((_, i) => (states[i] ?? 'locked') !== 'locked').map((l) => l.id);
  const fresh = useNewlyUnlocked(`path:${slug}`, unlockedIds);
  const opened = useRewards().chests.includes(slug);
  const finished = states.filter(isDone).length;
  const rows = lessons.length + 1;
  return (
    <div className="unit__body">
      <Trail states={states} rows={rows} />
      <ol className="nodes">
        {lessons.map((lesson, i) => (
          <LessonNode
            key={lesson.id}
            state={states[i] ?? 'locked'}
            index={i}
            title={lesson.title}
            to={lessonPath(slug, lesson.id)}
            offset={nodeOffset(i)}
            isNext={i === currentIndex}
            progress={lessons.length === 0 ? 0 : finished / lessons.length}
            unlocking={fresh.has(lesson.id)}
          />
        ))}
        <ChestNode slug={slug} unit={unit} state={chestState(states, opened)} offset={nodeOffset(lessons.length)} />
      </ol>
      {currentIndex >= 0 && (
        <Mascot size={56} className="unit__mascot" style={{ top: currentIndex * ROW + ROW / 2 - 28 }} />
      )}
    </div>
  );
}
