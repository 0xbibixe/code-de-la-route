import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import type { NodeState } from '../lib/progress';
import { Icon, type IconName } from './Icon';

const STATE_TEXT: Record<NodeState, string> = {
  locked: 'Verrouillée',
  available: 'À faire',
  done: 'Terminée',
  gold: 'Terminée, sans faute',
};

/** Spoken state: "en cours" marks the one lesson to do next. */
export function nodeStateWord(state: NodeState, isNext: boolean): string {
  if (isNext) return 'en cours';
  return state === 'gold' ? 'terminée sans faute' : STATE_TEXT[state].toLowerCase();
}

const STATE_ICON: Record<NodeState, IconName> = {
  locked: 'lock',
  available: 'star',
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
  /** Share of the unit already done (0..1): drawn as a ring around the current node. */
  progress?: number;
  /** Just unlocked since the path was last shown: play the unlock pop once (motion spec §7). */
  unlocking?: boolean;
}

function ProgressHalo({ value }: { value: number }) {
  const shown = Math.min(1, Math.max(0, value));
  return (
    <svg className="node__ring" viewBox="0 0 88 88" aria-hidden="true" focusable="false">
      <circle className="node__ring-track" cx="44" cy="44" r="40" pathLength={100} />
      <circle
        className="node__ring-fill"
        cx="44"
        cy="44"
        r="40"
        pathLength={100}
        strokeDasharray={`${Math.max(shown * 100, 4)} 100`}
      />
    </svg>
  );
}

/** One lesson on the path: a round 3D node. Locked nodes are not links; the state is always spelled out. */
export function LessonNode({
  state,
  index,
  title,
  to,
  offset = 0,
  isNext = false,
  progress = 0,
  unlocking = false,
}: LessonNodeProps) {
  const style = { '--offset': `${offset}px` } as CSSProperties;
  const label = `Leçon ${index + 1} : ${title}`;
  const spoken = `${label}, ${nodeStateWord(state, isNext)}`;
  const pop = unlocking && state !== 'locked';
  const disc = (
    <span className="node__stage">
      {isNext ? <ProgressHalo value={progress} /> : null}
      {isNext ? (
        <span className="node__bubble" aria-hidden="true">
          Commencer
        </span>
      ) : null}
      <span className={pop ? 'node__disc pa-anim-unlock' : 'node__disc'}>
        {pop ? <span className="node__halo pa-anim-halo" aria-hidden="true" /> : null}
        <Icon name={STATE_ICON[state]} size={isNext ? 30 : 28} />
        {pop ? (
          <span className="node__lock pa-anim-unlock-lock" aria-hidden="true">
            <Icon name="lock" size={28} />
          </span>
        ) : null}
      </span>
    </span>
  );
  const text = (
    <span className="node__text">
      <span className="node__title">{label}</span>
      <span className="visually-hidden">, </span>
      <span className="node__state">{isNext ? 'En cours' : STATE_TEXT[state]}</span>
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
        <div className="node__target" role="group" aria-label={spoken} aria-disabled="true">
          {disc}
          {text}
        </div>
      ) : (
        <Link className="node__target" to={to}>
          {disc}
          {text}
        </Link>
      )}
    </li>
  );
}
