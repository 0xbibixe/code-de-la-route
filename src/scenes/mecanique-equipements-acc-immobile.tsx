import { Actor, blink, drive, laneCoord, lamp, palette, par, pathFrom, polyline, Road, SceneFrame, seq, startPose, Tree, useTimeline, Vehicle, wait } from './kit';
import { Pill, Show, WheelHands } from './mech-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Régulateur adaptatif : véhicule immobile dévoilé',
  desc: 'Vue de dessus : voiture bleue avec régulateur adaptatif suit un camion ; celui-ci se déporte et dévoile un véhicule arrêté sur la voie, la voiture bleue doit reprendre la main',
} as const;

const RIGHT = laneCoord('E');
const LEFT = laneCoord('W');
const blue = polyline([[30, RIGHT], [150, RIGHT]]);
const blue2 = polyline([[150, RIGHT], [228, RIGHT]]);
const blue3 = polyline([[228, RIGHT], [268, RIGHT]]);
const truck1 = polyline([[100, RIGHT], [200, RIGHT]]);
const truck2 = pathFrom(200, RIGHT).curve(222, RIGHT, 232, LEFT, 258, LEFT).line(440, LEFT).build();
const RED_X = 335;

const STEPS = [
  par(
    seq(drive('blue', blue, 3000, 'linear'), drive('blue', blue2, 2000, 'linear'), drive('blue', blue3, 2000, 'easeOut')),
    seq(wait(5000), lamp('blue', 'brake', 2000)),
    seq(drive('truck', truck1, 2000, 'linear'), drive('truck', truck2, 5000, 'linear')),
    blink('red', 'hazard', 7000),
  ),
] as const;

/** Adaptive cruise control follows the truck; once it swerves, the parked car is not detected: take over. */
export default function AccImmobile({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={50} y={50} />
      <Tree x={200} y={200} size={0.9} />
      <Road layout="straight" />
      <Actor id="red" initial={{ x: RED_X, y: RIGHT, angle: 0 }}>
        <Vehicle kind="car" color="#ff4b4b" />
      </Actor>
      <Actor id="truck" initial={startPose(truck1)}>
        <Vehicle kind="truck" color="#ffffff" />
      </Actor>
      <Actor id="blue" initial={startPose(blue)}>
        <Vehicle kind="car" color="#1cb0f6" />
        <g data-testid="radar" fill="none" stroke={palette.blue} strokeWidth={2} strokeLinecap="round" opacity={0.8}>
          <path d="M26 -8 q6 8 0 16" />
          <path d="M33 -13 q9 13 0 26" />
          <path d="M40 -18 q12 18 0 36" />
        </g>
      </Actor>
      <Show tl={tl} from={3200}>
        <g transform={`translate(${RED_X - 6} 74)`} data-testid="radar-unknown">
          <circle r={10} fill="#afafaf" stroke="#fff" strokeWidth={1.6} />
          <text textAnchor="middle" dominantBaseline="central" fontSize={13} fontWeight={800} fill="#fff">?</text>
        </g>
      </Show>
      <Show tl={tl} from={5000}>
        <rect x={8} y={8} width={44} height={44} rx={12} fill="#fff" stroke={palette.grayLight} strokeWidth={2} />
        <WheelHands x={30} y={28} />
        <Pill x={180} y={200} lines={['Le conducteur reste responsable']} tone="blue" />
      </Show>
    </SceneFrame>
  );
}
