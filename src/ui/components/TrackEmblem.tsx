import { TRACK_EMBLEM_URLS, type EmblemState } from '../../assets/tracks';
import type { Track } from '../../content/schema';

/** Spoken state: the locked emblem is deliberately faint, so its meaning is always in text too. */
export const EMBLEM_STATE_TEXT: Record<EmblemState, string> = {
  locked: 'verrouillé, aucun cours commencé',
  unlocked: 'en cours',
  gold: 'terminé, emblème d’or',
};

interface TrackEmblemProps {
  track: Track;
  state: EmblemState;
  /** Track name, for the accessible name ("Parcours Claude Code : en cours"). */
  label: string;
  size?: number;
  className?: string;
}

/** Track emblem (unlocked / locked / gold). Fixed size, so no layout shift while it loads. */
export function TrackEmblem({ track, state, label, size = 40, className }: TrackEmblemProps) {
  return (
    <img
      src={TRACK_EMBLEM_URLS[track][state]}
      width={size}
      height={size}
      alt={`Parcours ${label} : ${EMBLEM_STATE_TEXT[state]}`}
      decoding="async"
      draggable={false}
      className={['emblem', `emblem--${state}`, className].filter(Boolean).join(' ')}
      data-state={state}
    />
  );
}
