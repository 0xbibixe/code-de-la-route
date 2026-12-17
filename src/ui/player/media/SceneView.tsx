import { useEffect, useState, type ComponentType } from 'react';
import type { SceneProps } from '../../../scenes/types';
import { useReducedMotion } from '../motion';
import { MediaPlaceholder } from './SignImage';
import styles from './media.module.css';

export type { SceneProps };

type SceneModule = { default: ComponentType<SceneProps> };

/** Each scene is its own lazy chunk, fetched when a question that uses it is shown. */
const sceneModules = import.meta.glob<SceneModule>(['../../../scenes/*.tsx', '!../../../scenes/*.test.tsx']);

const sceneLoader = (ref: string): (() => Promise<SceneModule>) | undefined =>
  sceneModules[`../../../scenes/${ref}.tsx`];

/** Scene ids are kebab-case file names. */
export const SCENE_REF = /^[a-z0-9]+(-[a-z0-9]+)*$/;

type Loaded = { status: 'loading' } | { status: 'missing' } | { status: 'ready'; Scene: ComponentType<SceneProps> };

function useScene(ref: string): Loaded {
  const [state, setState] = useState<Loaded>({ status: 'loading' });
  useEffect(() => {
    let cancelled = false;
    const load = SCENE_REF.test(ref) ? sceneLoader(ref) : undefined;
    if (!load) {
      setState({ status: 'missing' });
      return undefined;
    }
    setState({ status: 'loading' });
    load().then(
      (m) => !cancelled && setState({ status: 'ready', Scene: m.default }),
      () => !cancelled && setState({ status: 'missing' }),
    );
    return () => {
      cancelled = true;
    };
  }, [ref]);
  return state;
}

/** An animated situation (SVG + framer-motion) with Play / Pause / Replay. No autoplay under reduced motion, or when `autoPlay` is off. */
export function SceneView({ sceneRef, alt, autoPlay = true }: { sceneRef: string; alt: string; autoPlay?: boolean }) {
  const reduced = useReducedMotion();
  const scene = useScene(sceneRef);
  const [playing, setPlaying] = useState(autoPlay && !reduced);
  const [ended, setEnded] = useState(false);
  const [run, setRun] = useState(0);

  if (scene.status === 'missing') {
    return <MediaPlaceholder label={alt} detail={`Scène ${sceneRef} indisponible`} />;
  }
  const { Scene } = scene.status === 'ready' ? scene : { Scene: null };

  const onToggle = () => {
    if (ended) {
      setEnded(false);
      setRun((n) => n + 1);
      setPlaying(true);
    } else {
      setPlaying((p) => !p);
    }
  };

  return (
    <div className={styles.frame}>
      <div className={styles.scene} role="img" aria-label={alt} data-testid="scene">
        {Scene ? (
          <Scene
            key={run}
            playing={playing}
            onEnd={() => {
              setPlaying(false);
              setEnded(true);
            }}
          />
        ) : (
          <span className={styles.loading}>Chargement…</span>
        )}
      </div>
      <button type="button" className={styles.control} onClick={onToggle} disabled={!Scene}>
        {ended ? 'Rejouer' : playing ? 'Pause' : 'Lecture'}
      </button>
    </div>
  );
}
