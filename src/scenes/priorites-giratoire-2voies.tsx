import {
  Actor, at, blink, CENTER_X, CENTER_Y, drive, palette, Road, SceneFrame, set, Sign, startPose, Tree, useTimeline, useValue, Vehicle,
  YieldLine,
} from './kit';
import { bezierPoints, Caption, COLOR_A, LANE_N, MeCar, onCircle, pathOf, ringPoints, smoothBetween } from './priorites-a-shared';
import type { SceneProps } from './types';

export const meta = {
  title: 'Changement de voie dans un giratoire à deux voies',
  desc: "Vue de dessus d'un giratoire à deux voies : votre voiture bleue est sur la voie intérieure et une voiture rouge circule sur la voie extérieure, à sa droite.",
} as const;

const CX = CENTER_X;
const CY = CENTER_Y;
const OUTER = 64.5;
const INNER = 39.5;
const ENTRY_DEG = 69;

const entry = onCircle(CX, CY, INNER, ENTRY_DEG);
const tangent: readonly [number, number] = [Math.sin((ENTRY_DEG * Math.PI) / 180), -Math.cos((ENTRY_DEG * Math.PI) / 180)];

/** Blue car: enters on the inner lane (left), then moves out to the outer lane behind the red car, signalling right. */
const vPath = pathOf([
  [LANE_N, 232],
  [LANE_N, 205],
  ...bezierPoints([LANE_N, 205], [LANE_N, 185], [entry[0] - 12 * tangent[0], entry[1] - 12 * tangent[1]], entry),
  ...ringPoints(CX, CY, (deg) => INNER + (OUTER - INNER) * smoothBetween(deg, -110, -150), ENTRY_DEG, -160),
]);
/** Red car: on the outer lane (right of V), a little ahead, same direction. */
const aPath = pathOf(ringPoints(CX, CY, () => OUTER, 95, -215));

const STEPS = [
  at(0, drive('v', vPath, 7600, 'linear')),
  at(0, drive('a', aPath, 7700, 'linear')),
  at(4300, blink('v', 'right', 3400)),
  at(4600, set('sign', true)),
  at(7400, set('end', true)),
] as const;

/** Two-lane roundabout: a lane change follows the priority rules and must be signalled. */
export default function PrioritesGiratoire2Voies({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const sign = useValue(tl, 'sign', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={44} y={70} />
      <Tree x={96} y={30} size={0.8} />
      <Tree x={318} y={60} />
      <Tree x={300} y={206} size={0.9} />
      <Road layout="roundabout" ringRadius={50} />
      <g data-testid="two-lane-ring">
        <circle cx={CX} cy={CY} r={52} fill="none" stroke={palette.asphalt} strokeWidth={50} />
        <circle cx={CX} cy={CY} r={52} fill="none" stroke={palette.white} strokeWidth={1.6} strokeDasharray="10 9" />
        <circle cx={CX} cy={CY} r={75.8} fill="none" stroke={palette.white} strokeWidth={1.6} strokeDasharray="14 8" />
        <circle cx={CX} cy={CY} r={27} fill={palette.grassDark} stroke={palette.sidewalk} strokeWidth={4} />
        <circle cx={CX} cy={CY} r={10} fill={palette.green} />
      </g>
      <YieldLine x={LANE_N} y={204} angle={-90} />
      <Sign x={226} y={208} shape="triangle" inverted size={24} />
      <Actor id="a" initial={startPose(aPath)}>
        <Vehicle kind="car" color={COLOR_A} />
      </Actor>
      <Actor id="v" initial={startPose(vPath)}>
        <MeCar />
      </Actor>
      <Caption x={62} y={8} lines={['Je change de', 'voie : priorité', 'et clignotant']} visible={sign} />
    </SceneFrame>
  );
}
