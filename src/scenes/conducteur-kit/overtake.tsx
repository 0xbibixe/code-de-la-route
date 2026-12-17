import {
  Actor, at, blink, drive, FONT_FAMILY, par, pathFrom, polyline, Road, SceneFrame, seq, set, startPose,
  Tree, useTimeline, useValue, Vehicle, wait, palette,
} from '../kit';
import { Caption, Fade, Pinned } from './parts';
import type { SceneProps } from '../types';

/** Overtaking a cyclist outside built-up areas (shared by the two cyclist scenes). */
export interface OvertakeProps extends SceneProps {
  readonly title: string;
  readonly desc: string;
  readonly carColor: string;
  readonly legend: readonly string[];
  /** Draw a green "road ahead is clear" arrow in the oncoming lane. */
  readonly clearRoad?: boolean;
}

const RIGHT_LANE_Y = 135;
const PASS_Y = 115.5; // car side is 15 units (1.5 m at 10 units/m) from the cyclist
const BIKE_Y = 143;
const carA = polyline([[18, RIGHT_LANE_Y], [87, RIGHT_LANE_Y]]);
const carB = pathFrom(87, RIGHT_LANE_Y).curve(103, RIGHT_LANE_Y, 114, PASS_Y, 130, PASS_Y).build();
const carC = polyline([[130, PASS_Y], [247, PASS_Y]]);
const carD = pathFrom(247, PASS_Y).curve(263, PASS_Y, 274, RIGHT_LANE_Y, 290, RIGHT_LANE_Y).build();
const carE = polyline([[290, RIGHT_LANE_Y], [327, RIGHT_LANE_Y]]);
const bike = polyline([[141, BIKE_Y], [231, BIKE_Y]]);

const STEPS = [
  par(
    seq(
      drive('car', carA, 1600, 'linear'), drive('car', carB, 1090, 'linear'), drive('car', carC, 2700, 'linear'),
      drive('car', carD, 1090, 'linear'), drive('car', carE, 860, 'linear'),
    ),
    drive('bike', bike, 7340, 'linear'),
    at(1200, blink('car', 'left', 1600)),
    at(5200, blink('car', 'right', 1500)),
    at(3600, set('dim', true)),
    at(5200, set('dim', false)),
    at(5400, set('cap', true)),
    wait(7400),
  ),
] as const;

const tagStyle = { fontFamily: FONT_FAMILY, fontWeight: 800, fontSize: 11.5 } as const;

export function Overtake({ playing, onEnd, title, desc, carColor, legend, clearRoad = false }: OvertakeProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const dim = useValue(tl, 'dim', false);
  const cap = useValue(tl, 'cap', false);
  const carStart = startPose(carA);
  const bikeStart = startPose(bike);
  return (
    <SceneFrame title={title} desc={desc} timeline={tl}>
      <Tree x={30} y={40} size={1.1} />
      <Tree x={110} y={58} size={0.8} />
      <Tree x={310} y={48} size={1} />
      <Tree x={60} y={214} size={0.9} />
      <Tree x={286} y={206} size={1.1} />
      <Road layout="straight" />
      {clearRoad && (
        <g stroke={palette.green} strokeWidth={3} strokeLinecap="round" strokeDasharray="8 7" fill="none" opacity={0.9} data-testid="clear-road">
          <line x1={330} y1={104} x2={60} y2={104} />
          <polyline points="70,97 58,104 70,111" strokeDasharray="none" />
        </g>
      )}
      <Actor id="bike" initial={bikeStart}><Vehicle kind="bike" color={palette.purple} /></Actor>
      <Actor id="car" initial={carStart}><Vehicle kind="car" color={carColor} signals={{ left: false, right: false }} /></Actor>
      <Pinned tl={tl} id="car" initial={carStart} dy={-27}>
        <text textAnchor="middle" fill={palette.white} stroke={palette.ink} strokeWidth={3} paintOrder="stroke" {...tagStyle}>70 km/h</text>
      </Pinned>
      <Pinned tl={tl} id="bike" initial={bikeStart} dy={22}>
        <text textAnchor="middle" fill={palette.white} stroke={palette.ink} strokeWidth={3} paintOrder="stroke" {...tagStyle}>20 km/h</text>
      </Pinned>
      <Pinned tl={tl} id="bike" initial={bikeStart}>
        <Fade visible={dim}>
          <g data-testid="gap-dimension" stroke={palette.gold} strokeWidth={2} strokeLinecap="round">
            <line x1={0} y1={-18.5} x2={0} y2={-4} />
            <line x1={-5} y1={-18.5} x2={5} y2={-18.5} />
            <line x1={-5} y1={-4} x2={5} y2={-4} />
          </g>
          <text x={9} y={-11} dominantBaseline="central" fill={palette.gold} stroke={palette.ink} strokeWidth={3} paintOrder="stroke" {...tagStyle}>1,5 m</text>
        </Fade>
      </Pinned>
      {clearRoad && <Caption x={180} y={14} lines={['Aucun véhicule en sens inverse']} />}
      <Caption x={180} y={188} lines={legend} tone="good" visible={cap} />
    </SceneFrame>
  );
}
