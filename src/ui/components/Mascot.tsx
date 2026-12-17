import type { CSSProperties } from 'react';
import { MASCOT_ICON_URL, MOOD_URLS, type Mood } from '../../assets/mascot';

/** Étincelle moods. 'sad' is drawn as encouraging, never mocking. */
export type MascotMood = Mood;

/** At or below this size the head-only icon reads better than the full body. */
export const MASCOT_ICON_MAX = 32;

/** Ambient loop per mood (motion spec §10); celebrate jumps three times then rests. */
const LOOP: Record<MascotMood, string> = {
  idle: 'pa-anim-bob',
  happy: 'pa-anim-bob',
  proud: 'pa-anim-bob',
  thinking: 'pa-anim-sway',
  sleepy: 'pa-anim-breathe',
  sad: 'pa-anim-breathe',
  celebrate: 'pa-anim-jump-loop',
};

interface MascotProps {
  mood?: MascotMood;
  size?: number;
  /** Accessible name; omit to make the mascot decorative. */
  label?: string;
  /** Play the mood's loop (static under reduced motion). Default true; never for the head icon. */
  animated?: boolean;
  /** Force the head-only icon; by default it is used at sizes <= MASCOT_ICON_MAX. */
  icon?: boolean;
  className?: string;
  style?: CSSProperties;
}

/** Étincelle, Pocket Academy's spark creature. Fixed width/height: no layout shift while the SVG loads. */
export function Mascot({ mood = 'idle', size = 96, label, animated = true, icon, className, style }: MascotProps) {
  const head = icon ?? size <= MASCOT_ICON_MAX;
  const loop = animated && !head ? LOOP[mood] : null;
  const a11y = label ? { alt: label } : { alt: '', 'aria-hidden': true as const };
  return (
    <img
      src={head ? MASCOT_ICON_URL : MOOD_URLS[mood]}
      width={size}
      height={size}
      draggable={false}
      decoding="async"
      className={['mascot', `mascot--${mood}`, loop, className].filter(Boolean).join(' ')}
      data-mood={mood}
      style={style}
      {...a11y}
    />
  );
}
