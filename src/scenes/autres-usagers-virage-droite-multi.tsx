import {
  Actor, blink, Building, Crosswalk, drive, laneCoord, NumberArrow, palette, par, pathFrom, Pedestrian, polyline,
  Road, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait,
} from './kit';
import { Caption, Show, Sidewalk } from './autres-usagers-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Virage à droite en ville',
  desc: 'Vue de dessus : carrefour urbain, une voiture s’apprête à tourner à droite ; un piéton traverse la rue d’arrivée, un cycliste arrive sur la piste cyclable.',
} as const;

const LANE = laneCoord('E');
const SOUTH_X = laneCoord('S');
const TRACK_Y = 175;
const CROSS_Y = 200;
const TURN_R = SOUTH_X - 135;

const car = pathFrom(100, LANE).line(135, LANE).arc(135, LANE + TURN_R, TURN_R, -90, 0).line(SOUTH_X, 214).build();
const engaged = polyline([[205, CROSS_Y], [138, CROSS_Y]]);
const cyclist = polyline([[20, TRACK_Y], [330, TRACK_Y]]);
const onPavement = polyline([[36, 160], [128, 160]]);

const STEPS = [
  set('step', 1),
  par(
    drive('p1', engaged, 3400, 'linear'),
    drive('c', cyclist, 5000, 'linear'),
    drive('p2', onPavement, 6400, 'linear'),
    blink('car', 'right', 5600),
    seq(wait(3500), set('step', 2), drive('car', car, 2100, 'easeIn'), set('step', 3)),
  ),
  wait(1000),
] as const;

/** Right turn in town: yield to the pedestrian already crossing and to the cyclist on the track, not to the one on the pavement. */
export default function AutresUsagersVirageDroiteMulti({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const step = useValue<number>(tl, 'step', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={20} y={52} width={110} height={30} />
      <Building x={236} y={54} width={100} height={28} color="#d8c9b8" />
      <Tree x={20} y={20} size={0.9} />
      <Tree x={340} y={22} size={0.9} />
      <Sidewalk x={0} y={150} w={150} h={18} />
      <Sidewalk x={210} y={150} w={150} h={18} />
      <Sidewalk x={0} y={182} w={150} h={58} />
      <Sidewalk x={210} y={182} w={150} h={58} />
      <Road layout="cross" />
      <rect x={0} y={TRACK_Y - 8} width={360} height={16} fill={palette.green} opacity={0.5} data-testid="bike-track" />
      <Crosswalk x={180} y={CROSS_Y} angle={90} />
      <Actor id="p1" initial={startPose(engaged)}>
        <Pedestrian kind="adult" />
        <g transform="rotate(180)">
          <NumberArrow x={0} y={-20} n={1} to={[0, -9]} visible={step >= 1} />
        </g>
      </Actor>
      <Actor id="c" initial={startPose(cyclist)}>
        <Vehicle kind="bike" color="#ce82ff" />
        <NumberArrow x={0} y={-22} n={1} to={[0, -6]} visible={step >= 1} />
      </Actor>
      <Actor id="p2" initial={startPose(onPavement)}>
        <Pedestrian kind="adult" color="#ff9600" />
      </Actor>
      <Actor id="car" initial={startPose(car)}>
        <Vehicle kind="car" color="#ffc800" />
        <Show visible={step === 1}>
          <NumberArrow x={0} y={-22} n={2} to={[0, -9]} />
        </Show>
      </Actor>
      <Caption x={180} y={6} lines={['Priorité au piéton engagé (1) et au cycliste (1) ;', 'pas au piéton resté sur le trottoir']} visible={step >= 3} tone="ok" />
    </SceneFrame>
  );
}
