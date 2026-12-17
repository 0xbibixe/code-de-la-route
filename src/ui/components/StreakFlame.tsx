import { MOTION_ASSET_URLS } from '../../assets/motion';
import { useRise } from '../motion/hooks';

interface StreakFlameProps {
  streak: number;
  size?: number;
  /** Also render the number (rolls in when the streak rises). Hidden from AT: the parent labels it. */
  withCount?: boolean;
  /** Session-memory key for rise detection (default 'streak', shared by the HUD and Home). */
  riseKey?: string;
  /** Force the pop (e.g. the result screen knows the streak before the lesson). */
  rose?: boolean;
}

/**
 * Streak flame: flickers while the streak is alive, grey when it is 0, pops with a ring when the
 * streak went up since it was last shown (motion spec §1-2). Purely decorative (aria-hidden).
 */
export function StreakFlame({ streak, size = 20, withCount = false, riseKey = 'streak', rose }: StreakFlameProps) {
  const detected = useRise(riseKey, streak);
  const rises = rose === undefined ? detected : rose ? 1 : 0;
  const alive = streak > 0;
  return (
    <>
      <span
        key={`flame-${rises}`}
        className={`flame${rises > 0 ? ' pa-anim-pop' : ''}`}
        style={{ width: size, height: size }}
        aria-hidden="true"
        data-testid="streak-flame"
        data-rise={rises > 0 || undefined}
      >
        {rises > 0 ? <span className="flame__ring pa-anim-pop-ring" /> : null}
        <img
          src={alive ? MOTION_ASSET_URLS.flame : MOTION_ASSET_URLS['flame-off']}
          width={size}
          height={size}
          alt=""
          draggable={false}
          className={alive ? 'pa-anim-flame' : undefined}
        />
      </span>
      {withCount ? (
        <span key={`count-${rises}`} aria-hidden="true" className={rises > 0 ? 'flame__count pa-anim-roll-in' : 'flame__count'}>
          {streak}
        </span>
      ) : null}
    </>
  );
}
