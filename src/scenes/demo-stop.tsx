import { animate, motion, useMotionValue, useTransform, type AnimationPlaybackControls } from 'framer-motion';
import { useEffect, useRef } from 'react';
import type { SceneProps } from './types';

const DURATION_S = 6;
const START_X = -40;
const STOP_X = 108;

/** Demo scene: a car brakes and stops behind the stop line at a STOP sign. */
export default function DemoStop({ playing, onEnd }: SceneProps) {
  const progress = useMotionValue(0);
  const x = useTransform(progress, [0, 1], [START_X, STOP_X]);
  const brake = useTransform(progress, (p) => (p > 0.45 ? '#ff4b4b' : '#9a2f2f'));
  const controls = useRef<AnimationPlaybackControls | null>(null);
  const onEndRef = useRef(onEnd);
  onEndRef.current = onEnd;

  useEffect(() => {
    const run = animate(progress, 1, {
      duration: DURATION_S,
      ease: [0.2, 0.6, 0.35, 1],
      onComplete: () => onEndRef.current?.(),
    });
    run.pause();
    controls.current = run;
    return () => run.stop();
  }, [progress]);

  useEffect(() => {
    if (playing) controls.current?.play();
    else controls.current?.pause();
  }, [playing]);

  return (
    <svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <rect width="360" height="240" fill="#d7f0ff" />
      <rect y="120" width="360" height="120" fill="#a5ed6e" />
      <rect y="140" width="360" height="80" fill="#6b6b6b" />
      <path d="M0 180h360" stroke="#f7f7f7" strokeWidth="3" strokeDasharray="22 16" />
      <rect x="236" y="182" width="8" height="38" fill="#ffffff" />

      <rect x="296" y="62" width="8" height="78" rx="2" fill="#afafaf" />
      <polygon
        points="287,28 313,28 331,46 331,72 313,90 287,90 269,72 269,46"
        transform="translate(-4 0)"
        fill="#ff4b4b"
        stroke="#ffffff"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <text x="296" y="66" textAnchor="middle" fontFamily="system-ui, sans-serif" fontSize="19" fontWeight="800" fill="#ffffff">
        STOP
      </text>

      <g transform="translate(0 8)">
      <motion.g style={{ x }}>
        <rect x="20" y="170" width="92" height="30" rx="10" fill="#58cc02" />
        <path d="M38 170l12-20h38l12 20z" fill="#58a700" />
        <path d="M54 168l8-14h22l8 14z" fill="#d7f0ff" />
        <motion.rect x="20" y="178" width="7" height="10" rx="2" style={{ fill: brake }} />
        <rect x="105" y="178" width="7" height="10" rx="2" fill="#ffc800" />
        <circle cx="42" cy="202" r="9" fill="#4b4b4b" />
        <circle cx="42" cy="202" r="3.5" fill="#afafaf" />
        <circle cx="92" cy="202" r="9" fill="#4b4b4b" />
        <circle cx="92" cy="202" r="3.5" fill="#afafaf" />
      </motion.g>
      </g>
    </svg>
  );
}
