import {
  Actor, drive, lamp, par, pathFrom, polyline, SceneFrame, seq, set, startPose, palette, Tree,
  useTimeline, useValue, Vehicle, wait,
} from './kit';
import { Caption, MeCar } from './priorites-b-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Croisement difficile sur une route de montagne',
  desc:
    "Vue de dessus : votre voiture bleue descend une route de montagne étroite ; une voiture verte monte vers vous, sans place d'évitement proche.",
} as const;

const ROAD_TOP = 100;
const ROAD_H = 36;
const BAY_X = 150;
const BAY_W = 90;
const BAY_H = 26;

const vDown = pathFrom(22, 127).line(110, 127).curve(135, 127, 140, 149, 175, 149).build();
const vLeave = pathFrom(175, 149).curve(205, 149, 210, 127, 240, 127).line(345, 127).build();
const bUp = polyline([[340, 109], [50, 109]]);

const STEPS = [
  par(
    seq(
      drive('v', vDown, 3000, 'easeOut'),
      wait(2400),
      drive('v', vLeave, 1800, 'easeIn'),
    ),
    seq(wait(2000), lamp('v', 'brake', 3400)),
    drive('b', bUp, 7000, 'linear'),
    seq(wait(4400), set('note', true)),
  ),
  wait(200),
] as const;

const ROCKS = '60,70 100,52 150,60 188,46 240,58 300,44 360,56 360,92 0,92 0,76';

/** A narrow mountain road: the descending car waits in the lay-by and lets the climber pass. */
export default function PrioritesCroisementMontagne({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const note = useValue(tl, 'note', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl} background="#a4d85f">
      <polygon points={ROCKS} fill="#9aa0a8" data-testid="rock-face" />
      <polygon points="0,92 360,92 360,80 0,84" fill="#7d838c" opacity={0.45} />
      <Tree x={36} y={170} size={1} />
      <Tree x={296} y={206} size={0.9} />
      <Tree x={330} y={176} size={0.8} />
      <g data-testid="narrow-road">
        <rect x={0} y={ROAD_TOP - 1} width={360} height={ROAD_H + 2} fill={palette.white} />
        <rect x={0} y={ROAD_TOP} width={360} height={ROAD_H} fill={palette.asphalt} />
        <rect x={BAY_X} y={ROAD_TOP + ROAD_H - 2} width={BAY_W} height={BAY_H + 2} rx={4} fill={palette.asphalt} />
        <rect x={BAY_X} y={ROAD_TOP + ROAD_H + BAY_H - 1.5} width={BAY_W} height={1.5} fill={palette.white} />
      </g>
      <Caption x={300} y={10} width={110} lines={['Descente : 8 %']} />
      <Actor id="b" initial={startPose(bUp)}>
        <Vehicle kind="car" color={palette.green} />
      </Actor>
      <Actor id="v" initial={startPose(vDown)}>
        <MeCar />
      </Actor>
      <Caption x={180} y={196} width={320} lines={['Le véhicule descendant', "s'arrête à temps le premier"]} tone="good" visible={note} />
    </SceneFrame>
  );
}
