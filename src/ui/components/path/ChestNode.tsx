import { useState, type CSSProperties } from 'react';
import { claimChest } from '../../lib/rewards';
import { CHEST_BONUS_XP } from '../../lib/quests';
import { useReducedMotion } from '../../motion/hooks';
import { ChestArt } from './ChestArt';

export type ChestState = 'locked' | 'ready' | 'opened';

interface ChestNodeProps {
  slug: string;
  unit: number;
  state: ChestState;
  offset: number;
}

const WORDS: Record<ChestState, string> = {
  locked: 'verrouillé, termine toutes les leçons de l’unité',
  ready: 'à ouvrir',
  opened: 'ouvert',
};

/** Reward chest closing a unit: locked until every lesson is done, then opens once for bonus XP. */
export function ChestNode({ slug, unit, state, offset }: ChestNodeProps) {
  const reduced = useReducedMotion();
  const [justOpened, setJustOpened] = useState(false);
  const open = () => {
    if (state !== 'ready') return;
    if (claimChest(slug, CHEST_BONUS_XP)) setJustOpened(true);
  };
  const style = { '--offset': `${offset}px` } as CSSProperties;
  const shown: ChestState = state;
  const label = `Coffre de l’unité ${unit} : ${CHEST_BONUS_XP} XP bonus, ${WORDS[shown]}`;
  return (
    <li className={`node node--chest node--chest-${shown}`} data-testid="chest-node" data-state={shown} style={style}>
      <button
        type="button"
        className="node__target node__target--button"
        aria-label={label}
        aria-disabled={shown !== 'ready'}
        onClick={open}
      >
        <span className="node__stage">
          <span className={`node__disc node__disc--chest${justOpened && !reduced ? ' chest--opening' : ''}`}>
            <ChestArt size={44} />
            {justOpened ? (
              <span className="chest__reward pa-anim-float-up" role="status">
                +{CHEST_BONUS_XP} XP
              </span>
            ) : null}
          </span>
        </span>
        <span className="node__text" aria-hidden="true">
          <span className="node__title">Coffre de l’unité {unit}</span>
          <span className="node__state">
            {shown === 'ready' ? `Ouvre-le : +${CHEST_BONUS_XP} XP` : shown === 'opened' ? 'Ouvert' : 'Verrouillé'}
          </span>
        </span>
      </button>
    </li>
  );
}
