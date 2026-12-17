import { Actor, Building, CENTER_X, laneCoord, lamp, par, polyline, Road, SceneFrame, seq, set, startPose, StopLine, TrafficLight, Tree, useTimeline, useValue, Vehicle, wait, type LightState } from './kit';
import { Caption, Label } from './equip-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Feu vert, véhicule immobile',
  desc: 'Vue de dessus : au feu vert, une voiture jaune ne démarre pas, la voiture du candidat est derrière elle.',
} as const;

const Y = laneCoord('E');
const yellow = polyline([[116, Y], [116, Y]]);
const green = polyline([[64, Y], [64, Y]]);

const STEPS = [
  par(
    lamp('yellow', 'brake', 3600),
    lamp('green', 'brake', 3600),
    seq(wait(1000), set('light', 'green'), wait(1000), set('t', 1), wait(1000), set('t', 2), wait(1000), set('t', 3), set('cap', true), wait(1600)),
  ),
] as const;

/** Green light for 3 seconds, the yellow car in front has not moved, nothing in the way: no honking. */
export default function KlaxonFeu({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const light = useValue<LightState>(tl, 'light', 'red');
  const t = useValue(tl, 't', 0);
  const cap = useValue(tl, 'cap', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={236} y={10} width={108} height={52} />
      <Building x={16} y={14} width={86} height={46} color="#d8c9b8" />
      <Building x={236} y={178} width={96} height={46} color="#cfd6dc" />
      <Tree x={40} y={196} size={1} />
      <Tree x={150} y={206} size={0.8} />
      <Road layout="cross" />
      <StopLine x={138} y={Y} angle={0} />
      <TrafficLight x={CENTER_X - 52} y={172} state={light} />
      <Actor id="yellow" initial={startPose(yellow)}>
        <Vehicle kind="car" color="#ffc800" />
      </Actor>
      <Actor id="green" initial={startPose(green)}>
        <Vehicle kind="car" color="#58cc02" />
        <g transform="translate(0 -24)">
          <Label x={0} y={0} text="Vous" size={11.5} pad={10} />
        </g>
      </Actor>
      <Label x={64} y={172} text={t > 0 ? `Vert : ${t} s` : 'Rouge'} size={12} visible />
      <Caption lines={['Feu vert depuis 3 s']} visible={cap} />
    </SceneFrame>
  );
}
