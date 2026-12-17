import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import type { NodeState } from '../lib/progress';
import { Icon, type IconName } from './Icon';

const STATE_TEXT: Record<NodeState, string> = {
  locked: 'Verrouillée',
  available: 'À faire',
  done: 'Terminée',
  gold: 'Sans faute',
};

const STATE_ICON: Record<NodeState, IconName> = {
  locked: 'lock',
  available: 'play',
  done: 'check',
  gold: 'star',
};

interface LessonNodeProps {
  state: NodeState;
  index: number;
  title: string;
  to: string;
  /** Horizontal offset on the winding path, in px. */
  offset?: number;
  isNext?: boolean;
  /** Just unlocked since the path was last shown: play the unlock pop once (motion spec §7). */
  unlocking?: boolean;
}

/** One lesson on the course path. Locked nodes are not links; state is always spelled out. */
export function LessonNode({ state, index, title, to, offset = 0, isNext = false, unlocking = false }: LessonNodeProps) {
  const style = { '--offset': `${offset}px` } as CSSProperties;
  const label = `Leçon ${index + 1} : ${title}`;
  const pop = unlocking && state !== 'locked';
  const disc = (
    <span className={pop ? 'node__disc pa-anim-unlock' : 'node__disc'}>
      {pop ? <span className="node__halo pa-anim-halo" aria-hidden="true" /> : null}
      <Icon name={STATE_ICON[state]} size={state === 'available' ? 26 : 28} />
      {pop ? (
        <span className="node__lock pa-anim-unlock-lock" aria-hidden="true">
          <Icon name="lock" size={28} />
        </span>
      ) : null}
    </span>
  );
  return (
    <li
      className={`node node--${state}${isNext ? ' node--next' : ''}`}
      data-testid="lesson-node"
      data-state={state}
      data-unlocking={pop || undefined}
      style={style}
    >
      {state === 'locked' ? (
        <div className="node__target" aria-disabled="true">
          {disc}
          <span className="node__text">
            <span className="node__title">{label}</span>
            <span className="node__state">{STATE_TEXT[state]}</span>
          </span>
        </div>
      ) : (
        <Link className="node__target" to={to}>
          {disc}
          <span className="node__text">
            <span className="node__title">{label}</span>
            <span className="node__state">{isNext ? 'Commencer' : STATE_TEXT[state]}</span>
          </span>
        </Link>
      )}
    </li>
  );
}
