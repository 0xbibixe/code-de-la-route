import {
  Actor, blink, Building, drive, par, pathFrom, polyline, SceneFrame, seq, set, startPose, palette, Tree,
  useTimeline, useValue, Vehicle, wait,
} from './kit';
import { Caption, Dim, ForbiddenPass, MeCar } from './priorites-b-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Dépassement avant un virage sans visibilité',
  desc:
    "Vue de dessus : votre voiture bleue suit un camion sur une route à double sens à ligne axiale discontinue ; un virage masqué par un talus boisé commence 40 m devant.",
} as const;

/** Road turning left (north): centre line radius 55 around (250, 65). */
const CX = 250;
const CY = 65;
const ROAD_D = `M -10 120 H ${CX} A 55 55 0 0 0 ${CX + 55} ${CY} V -10`;

const vApproach = polyline([[50, 135], [92, 135]]);
const vOut = pathFrom(92, 135).curve(100, 135, 104, 119, 112, 119).build();
const vBack = pathFrom(112, 119).curve(120, 119, 124, 135, 134, 135).build();
const truckPath = polyline([[150, 135], [205, 135]]);
const oncoming = pathFrom(CX + 40, -40).line(CX + 40, CY).arc(CX, CY, 40, 0, 90).line(40, 105).build();

const STEPS = [
  par(
    drive('truck', truckPath, 6000, 'linear'),
    seq(
      drive('v', vApproach, 3000, 'easeOut'),
      par(drive('v', vOut, 700, 'easeInOut'), blink('v', 'left', 1700)),
      set('hide', true),
      drive('v', vBack, 900, 'easeInOut'),
      set('step', 1),
      wait(1300),
    ),
    seq(wait(3000), drive('b', oncoming, 2900, 'linear')),
  ),
] as const;

/** A blind left bend ahead: no overtaking, even with a dashed centre line. */
export default function PrioritesDepassementVirage({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue(tl, 'step', 0);
  const hidden = useValue(tl, 'hide', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={14} y={14} width={96} height={42} color="#d8c9b8" />
      <g data-testid="curved-road" fill="none">
        <path d={ROAD_D} stroke={palette.white} strokeWidth={60} />
        <path d={ROAD_D} stroke={palette.asphalt} strokeWidth={57} />
        <path d={ROAD_D} stroke={palette.white} strokeWidth={2} strokeDasharray="10 9" />
      </g>
      <g data-testid="embankment">
        <circle cx={CX} cy={CY} r={24} fill="#8fc552" />
        <Tree x={CX - 6} y={CY - 4} size={1.3} />
        <Tree x={CX + 10} y={CY + 10} size={0.9} />
        <Tree x={CX - 14} y={CY + 14} size={0.8} />
      </g>
      <Tree x={150} y={50} size={0.9} />
      <Tree x={186} y={30} size={0.8} />
      <Tree x={316} y={196} size={0.9} />
      <Actor id="truck" initial={{ x: 150, y: 135, angle: 0 }}>
        <Vehicle kind="truck" color={palette.red} />
      </Actor>
      <Actor id="v" initial={startPose(vApproach)}>
        <MeCar />
      </Actor>
      <Actor id="b" initial={startPose(oncoming)}>
        <Vehicle kind="car" color={palette.green} />
      </Actor>
      <Dim from={[184, 168]} to={[CX, 168]} label="40 m" labelAt={[220, 190]} visible={!hidden} />
      <ForbiddenPass from={[108, 112]} to={[214, 112]} lift={24} visible={step >= 1} />
      <Caption x={110} y={204} width={200} lines={['Pas de visibilité :', 'pas de dépassement']} tone="bad" visible={step >= 1} />
    </SceneFrame>
  );
}
