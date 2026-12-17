import { Actor, blink, drive, fade, palette, par, pathFrom, SceneFrame, seq, set, startPose, useTimeline, useValue, Vehicle, wait } from './kit';
import { Caption, DriverIcon, Fade, WarningTriangle, pose } from './accidents-secours-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Voiture en panne juste après un virage',
  desc: "Vue de dessus : une route à deux voies décrit un virage ; une voiture en panne est immobilisée sur sa voie juste après la courbe, feux de détresse allumés, et un véhicule arrive en sens inverse.",
} as const;

/** Axis of the road: along the top, then a right-hand bend, then down the right of the picture. */
const AXIS_X = 310;
const AXIS_Y = 40;
const R = 60;
const CX = AXIS_X - R;
const CY = AXIS_Y + R;
const AXIS = pathFrom(-20, AXIS_Y).line(CX, AXIS_Y).arc(CX, CY, R, -90, 0).line(AXIS_X, 270).build();
const SOUTH_LANE = AXIS_X - 15;
const NORTH_LANE = AXIS_X + 15;
const RED_Y = 206;
const TRIANGLE_Y = 118;

/** White car behind the bend: appears, then brakes and stops before the triangle. */
const whiteA = pathFrom(205, AXIS_Y + 15).line(CX, AXIS_Y + 15).arc(CX, CY, R - 15, -90, -38).build();
const whiteB = pathFrom(CX + (R - 15) * Math.cos((-38 * Math.PI) / 180), CY + (R - 15) * Math.sin((-38 * Math.PI) / 180)).arc(CX, CY, R - 15, -38, -24).build();
/** Blue car comes the other way, up the opposite lane and round the bend. */
const blue = pathFrom(NORTH_LANE, 270).line(NORTH_LANE, CY).arc(CX, CY, R + 15, 0, -90).line(120, AXIS_Y - 15).build();

const STEPS = [
  par(
    blink('red', 'hazard', 7400),
    drive('blue', blue, 5200, 'linear'),
    seq(wait(3000), fade('white', 1, 250), drive('white', whiteA, 1900, 'linear'), par(drive('white', whiteB, 1700, 'easeOut'), set('brake', true))),
    seq(wait(3900), set('triangle', true), wait(500), set('ruler', true), wait(1500)),
  ),
] as const;

function RoadBend() {
  const d = AXIS.d;
  return (
    <g data-testid="road-bend">
      <path d={d} fill="none" stroke={palette.white} strokeWidth={60} />
      <path d={d} fill="none" stroke={palette.asphalt} strokeWidth={57} />
      <path d={d} fill="none" stroke={palette.white} strokeWidth={2} strokeDasharray="10 9" />
    </g>
  );
}

/** Dashed ruler between the triangle and the car, with a break mark: the distance is not to scale. */
function Ruler({ x, y1, y2, visible }: { x: number; y1: number; y2: number; visible: boolean }) {
  const mid = (y1 + y2) / 2;
  return (
    <Fade visible={visible}>
      <g data-testid="ruler" stroke={palette.text} strokeWidth={2} fill="none" strokeLinecap="round">
        <line x1={x - 5} y1={y1} x2={x + 5} y2={y1} />
        <line x1={x - 5} y1={y2} x2={x + 5} y2={y2} />
        <polyline points={`${x},${y1} ${x},${mid - 8} ${x - 5},${mid - 3} ${x + 5},${mid + 3} ${x},${mid + 8} ${x},${y2}`} />
      </g>
    </Fade>
  );
}

/** Breakdown after a bend: hazard lights, vest, then the triangle 30 m or more upstream. */
export default function AccidentsSecoursVirageEnPanne({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const triangle = useValue(tl, 'triangle', false);
  const ruler = useValue(tl, 'ruler', false);
  const brake = useValue(tl, 'brake', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <RoadBend />
      <rect x={20} y={80} width={226} height={60} rx={12} fill={palette.gray} opacity={0.55} data-testid="embankment" />
      <g data-testid="embankment-hatch" stroke="#8d8d8d" strokeWidth={2} opacity={0.5}>
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1={32 + i * 18} y1={134} x2={48 + i * 18} y2={86} />
        ))}
      </g>
      <Caption x={133} y={110} lines={['Visibilité', 'insuffisante']} />
      <Actor id="blue" initial={startPose(blue)}>
        <Vehicle kind="car" color={palette.blue} />
      </Actor>
      <Actor id="red" initial={pose(SOUTH_LANE, RED_Y, 90)}>
        <g data-lamp="left">
          <circle cx={-18} cy={-9} r={7} fill={palette.orange} opacity={0.45} />
          <circle cx={18} cy={-9} r={7} fill={palette.orange} opacity={0.45} />
        </g>
        <g data-lamp="right">
          <circle cx={-18} cy={9} r={7} fill={palette.orange} opacity={0.45} />
          <circle cx={18} cy={9} r={7} fill={palette.orange} opacity={0.45} />
        </g>
        <Vehicle kind="car" color={palette.red} />
      </Actor>
      <DriverIcon x={SOUTH_LANE - 4.5} y={RED_Y + 3} angle={90} />
      <WarningTriangle x={SOUTH_LANE} y={TRIANGLE_Y} angle={-90} visible={triangle} />
      <Actor id="white" initial={startPose(whiteA)} initialOpacity={0}>
        <Vehicle kind="car" color="#ffffff" signals={{ brake }} />
      </Actor>
      <Ruler x={268} y1={TRIANGLE_Y} y2={RED_Y - 20} visible={ruler} />
      <Caption x={216} y={168} lines={['30 m ou plus']} tone="ok" visible={ruler} />
    </SceneFrame>
  );
}
