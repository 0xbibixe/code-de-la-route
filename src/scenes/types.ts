/** Props every scene component receives (contract documented in src/scenes/README.md). */
export interface SceneProps {
  /** true: the animation runs; false: it is paused (or not started) and shows a still frame. */
  playing: boolean;
  /** Called once when the animation has played to the end. */
  onEnd?: () => void;
}
