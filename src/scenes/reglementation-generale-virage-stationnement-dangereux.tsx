import { Actor, blink, drive, lamp, palette, par, pathFrom, SceneFrame, seq, startPose, Tree, useTimeline, Vehicle, wait } from './kit';
import { Pill, Show } from './mech-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Stationnement en sortie de virage',
  desc: "Vue de dessus : une voiture verte se gare dans un virage sans visibilité ; une voiture bleue qui sort du virage doit freiner et se déporter pour l'éviter.",
} as const;

// Left-hand bend: the road heads north from the bottom, then turns west. Centre of the bend (130, 150).
const CX = 130;
const CY = 150;
const R_OUT = 85; // right lane (outer) of the northbound traffic
const R_IN = 55; // opposite lane (inner)
const at = (r: number, deg: number): [number, number] => [CX + r * Math.cos((deg * Math.PI) / 180), CY + r * Math.sin((deg * Math.PI) / 180)];

const centre = pathFrom(CX + 70, 262).line(CX + 70, CY).arc(CX, CY, 70, 0, -90).line(-20, CY - 70).build();
const parkSpot = at(100, -42);
const carA = pathFrom(CX + R_OUT, 262).line(CX + R_OUT, CY).arc(CX, CY, R_OUT, 0, -32).line(parkSpot[0], parkSpot[1]).build();
const carB = pathFrom(CX + R_OUT, 262)
  .line(CX + R_OUT, CY)
  .arc(CX, CY, R_OUT, 0, -22)
  .curve(...at(77, -34), ...at(58, -46), ...at(58, -58))
  .curve(...at(58, -70), ...at(78, -78), ...at(R_OUT, -86))
  .line(30, CY - R_OUT)
  .build();
const truck = pathFrom(-40, CY - R_IN).line(CX, CY - R_IN).arc(CX, CY, R_IN, -90, 0).line(CX + R_IN, 218).build();

const STEPS = [
  par(
    seq(drive('a', carA, 2300, 'easeOut')),
    lamp('a', 'brake', 2300),
    seq(wait(2300), blink('a', 'hazard', 4700)),
    seq(wait(1700), par(drive('b', carB, 4200, 'easeInOut'), lamp('b', 'brake', 2200))),
    seq(wait(2300), drive('c', truck, 4300, 'linear')),
  ),
] as const;

/** Parking in a bend with poor visibility: the following car has to brake and swerve. */
export default function VirageStationnementDangereux({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <path d={centre.d} fill="none" stroke={palette.white} strokeWidth={64} />
      <path d={centre.d} fill="none" stroke={palette.asphalt} strokeWidth={60} />
      <path d={centre.d} fill="none" stroke={palette.white} strokeWidth={2} strokeDasharray="10 9" />
      <g data-testid="hedge">
        <circle cx={CX} cy={CY} r={36} fill="#3fa34d" />
        {Array.from({ length: 12 }, (_, i) => {
          const [hx, hy] = at(36, i * 30);
          return <circle key={i} cx={hx} cy={hy} r={7} fill="#35913f" />;
        })}
        <circle cx={CX} cy={CY} r={26} fill="#4fbf5c" />
      </g>
      <Tree x={290} y={50} size={0.9} />
      <Tree x={40} y={196} />
      <Show tl={tl} from={2300}>
        <path d={`M${at(70, -8)} A70 70 0 0 0 ${at(70, -74)} L${at(104, -74)} A104 104 0 0 1 ${at(104, -8)} Z`} fill="#000" opacity={0.2} />
      </Show>
      <Actor id="a" initial={startPose(carA)}>
        <Vehicle kind="car" color="#58cc02" />
      </Actor>
      <Actor id="c" initial={startPose(truck)}>
        <Vehicle kind="truck" color="#ff4b4b" />
      </Actor>
      <Actor id="b" initial={startPose(carB)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <Show tl={tl} from={2000}>
        <Pill x={CX} y={CY} lines={['Visibilité', 'insuffisante']} tone="ink" />
      </Show>
      <Show tl={tl} from={3000}>
        <line x1={266} y1={112} x2={226} y2={92} stroke={palette.redDark} strokeWidth={2.4} strokeLinecap="round" />
        <Pill x={296} y={118} lines={['Stationnement', 'dangereux']} tone="red" />
      </Show>
    </SceneFrame>
  );
}
