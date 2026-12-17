import {
  Actor, drive, lamp, par, pathFrom, Pedestrian, polyline, SceneFrame, seq, set, startPose, palette, Tree,
  useTimeline, useValue, Vehicle, wait,
} from './kit';
import { Caption, Dim, MeCar } from './priorites-b-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Véhicule garé juste avant un virage sans visibilité',
  desc:
    "Vue de dessus : une voiture bleue est garée sur le bord droit à 10 m d'un virage masqué par une haie ; une voiture rouge arrive à 70 km/h et doit se déporter.",
} as const;

/** Road turning right (south): centre line radius 70 around (240, 190). */
const CX = 240;
const CY = 190;
const ROAD_D = `M -10 120 H ${CX} A 70 70 0 0 1 ${CX + 70} ${CY} V 250`;
const PARKED_X = 150;
const PARKED_Y = 141;

const approach = polyline([[22, 135], [82, 135]]);
const swerve = pathFrom(82, 135)
  .curve(100, 135, 105, 113, 125, 113)
  .line(185, 113)
  .curve(205, 113, 210, 135, 228, 135)
  .arc(CX, CY, 55, 270, 320)
  .build();

const STEPS = [
  par(
    seq(
      drive('a', approach, 2000, 'linear'),
      par(drive('a', swerve, 3400, 'easeOut'), lamp('a', 'brake', 1800)),
      set('step', 2),
      wait(1000),
    ),
    seq(wait(2000), set('step', 1)),
  ),
] as const;

/** Parking just before a blind bend is dangerous: the car behind must swerve at the last moment. */
export default function PrioritesStationnementVirage({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <g data-testid="curved-road" fill="none">
        <path d={ROAD_D} stroke={palette.white} strokeWidth={60} />
        <path d={ROAD_D} stroke={palette.asphalt} strokeWidth={57} />
        <path d={ROAD_D} stroke={palette.white} strokeWidth={2} strokeDasharray="10 9" />
      </g>
      <g data-testid="hedge">
        <path d={`M ${CX} ${CY - 34} A 34 34 0 0 1 ${CX + 34} ${CY}`} fill="none" stroke="#2f8f3c" strokeWidth={10} strokeLinecap="round" />
        <Tree x={CX + 12} y={CY - 14} size={1} />
        <Tree x={CX - 6} y={CY - 4} size={0.9} />
      </g>
      <Tree x={40} y={60} />
      <Tree x={110} y={190} size={0.9} />
      <Tree x={330} y={60} size={0.9} />
      {step < 1 && <polygon points="38,135 134,123 134,147" fill={palette.gold} opacity={0.35} data-testid="view-cone" />}
      <Actor id="a" initial={startPose(approach)}>
        <Vehicle kind="car" color={palette.red} />
      </Actor>
      <g transform={`translate(${PARKED_X} ${PARKED_Y})`}>
        <MeCar />
      </g>
      <Pedestrian pose={{ x: PARKED_X + 16, y: 162, angle: -90 }} />
      <Dim from={[46, 168]} to={[PARKED_X - 18, 168]} label="25 m" labelAt={[92, 190]} visible={step < 1} />
      <Caption x={110} y={204} width={190} lines={['Stationnement dangereux']} tone="bad" visible={step >= 2} />
    </SceneFrame>
  );
}
