import { Actor, Tree, drive, fade, palette, par, Pedestrian, polyline, Road, SceneFrame, seq, set, startPose, blink, useTimeline, useValue, Vehicle, wait } from './kit';
import { Caption, Flash, Shoulder, pose } from './accidents-secours-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Collision en chaîne de trois voitures',
  desc: "Vue de dessus : trois voitures, rouge, verte et bleue, à l'arrêt l'une derrière l'autre sur une route droite après une collision en chaîne ; la verte (la vôtre) est entre les deux autres et les conducteurs sont sortis.",
} as const;

const Y = 105;
const line = (x0: number, x1: number) => polyline([[x0, Y], [x1, Y]]);
const redA = line(220, 130);
const redB = line(130, 125);
const greenA = line(270, 180);
const greenB = line(180, 166);
const blueA = line(320, 230);
const blueB = line(230, 202);
const walk = (x: number) => polyline([[x, 95], [x, 72]]);
const STOPS = [125, 166, 202] as const;

const STEPS = [
  par(
    seq(drive('red', redA, 3000, 'linear'), drive('red', redB, 300, 'easeOut')),
    seq(drive('green', greenA, 3000, 'linear'), drive('green', greenB, 470, 'linear')),
    seq(drive('blue', blueA, 3000, 'linear'), drive('blue', blueB, 930, 'linear')),
    seq(wait(3450), set('f1', true), wait(600), set('f1', false)),
    seq(wait(3900), set('f2', true), wait(600), set('f2', false)),
    seq(
      wait(4600),
      par(blink('red', 'hazard', 2600), blink('green', 'hazard', 2600), blink('blue', 'hazard', 2600), set('exit', true),
        fade('pr', 1, 200), drive('pr', walk(STOPS[0]), 1000, 'easeOut'),
        seq(wait(150), fade('pg', 1, 200), drive('pg', walk(STOPS[1]), 1000, 'easeOut')),
        seq(wait(300), fade('pb', 1, 200), drive('pb', walk(STOPS[2]), 1000, 'easeOut'))),
    ),
  ),
] as const;

const KEY = ['Avant : rouge', 'Vous : verte', 'Arrière : bleue'] as const;
const KEY_COLOR = [palette.red, palette.green, palette.blue] as const;

/** Three-car pile-up: the middle (green) car is the player's. */
export default function AccidentsSecoursCarambolageConstat({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const f1 = useValue(tl, 'f1', false);
  const f2 = useValue(tl, 'f2', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={30} size={0.9} />
      <Tree x={318} y={34} size={0.8} />
      <Road layout="straight" />
      <Shoulder y={60} height={30} />
      {KEY.map((text, i) => (
        <Caption key={text} x={14} y={168 + i * 26} anchor="left" lines={[text]} dot={KEY_COLOR[i]} tone={i === 1 ? 'ok' : 'info'} />
      ))}
      <Actor id="red" initial={startPose(redA)}>
        <Vehicle kind="car" color={palette.red} />
      </Actor>
      <Actor id="green" initial={startPose(greenA)}>
        <Vehicle kind="car" color={palette.green} />
        <rect x={-22} y={-13} width={44} height={26} rx={7} fill="none" stroke={palette.white} strokeWidth={2.4} strokeDasharray="5 3" />
      </Actor>
      <Actor id="blue" initial={startPose(blueA)}>
        <Vehicle kind="car" color={palette.blue} />
      </Actor>
      <Flash x={145} y={Y} visible={f1} />
      <Flash x={184} y={Y} visible={f2} />
      <Actor id="pr" initial={pose(STOPS[0], 95, -90)} initialOpacity={0}>
        <Pedestrian kind="adult" color={palette.red} />
      </Actor>
      <Actor id="pg" initial={pose(STOPS[1], 95, -90)} initialOpacity={0}>
        <Pedestrian kind="adult" color={palette.green} />
      </Actor>
      <Actor id="pb" initial={pose(STOPS[2], 95, -90)} initialOpacity={0}>
        <Pedestrian kind="adult" color={palette.blue} />
      </Actor>
    </SceneFrame>
  );
}
