/**
 * Motion assets + constants. CSS keyframes live in ./keyframes.css (import it once, e.g. in main.tsx:
 * `import './assets/motion/keyframes.css'`).
 */
export { DURATIONS, seconds, type DurationKey } from './durations';
export { EASE, EASE_CSS, SPRINGS, type Bezier, type EaseKey } from './easings';

export type MotionAsset = 'flame' | 'flame-off' | 'heart' | 'spark' | 'xp';

export const MOTION_ASSET_URLS: Record<MotionAsset, string> = {
  flame: new URL('./flame.svg', import.meta.url).href,
  'flame-off': new URL('./flame-off.svg', import.meta.url).href,
  heart: new URL('./heart.svg', import.meta.url).href,
  spark: new URL('./spark.svg', import.meta.url).href,
  xp: new URL('./xp.svg', import.meta.url).href,
};
