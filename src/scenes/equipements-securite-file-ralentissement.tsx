import {
  Actor, at, blink, Building, drive, laneCoord, lamp, par, polyline, Road, SceneFrame, seq, set, startPose, Tree, useTimeline,
  useValue, Vehicle, wait, palette,
} from './kit';
import { Caption, HazardGlow, Label } from './equip-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Ralentissement en file',
  desc: 'Vue de dessus : quatre voitures en file sur une voie, la dernière allume ses feux de détresse pendant que la file ralentit fortement.',
} as const;

const Y = laneCoord('E');
const CARS = [
  { id: 'V1', x: 205, color: '#58cc02' },
  { id: 'V2', x: 152, color: '#ff9600' },
  { id: 'V3', x: 99, color: '#ce82ff' },
  { id: 'V4', x: 46, color: '#1cb0f6' },
] as const;
const FAST = 100;
const SLOW = 22;
const LEGS = CARS.map((c) => ({
  id: c.id,
  first: polyline([[c.x, Y], [c.x + FAST, Y]]),
  second: polyline([[c.x + FAST, Y], [c.x + FAST + SLOW, Y]]),
}));
const v5a = polyline([[-90, Y], [10, Y]]);
const v5b = polyline([[10, Y], [40, Y]]);

const STEPS = [
  par(
    ...LEGS.map((l) => drive(l.id, l.first, 3000, 'linear')),
    drive('V5', v5a, 3000, 'linear'),
    seq(wait(400), set('cap', true)),
  ),
  at(0, blink('hz', 'beacon', 6500)),
  par(
    ...LEGS.flatMap((l) => [drive(l.id, l.second, 3500, 'easeOut'), lamp(l.id, 'brake', 3500)]),
    drive('V5', v5b, 3500, 'easeOut'),
    lamp('V5', 'brake', 3500),
    set('speed', 20),
  ),
] as const;

/** Queue of V1..V4 slowing from 90 to 20: only the last one (V4) puts its hazard lights on; V5 arrives. */
export default function FileRalentissement({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const cap = useValue(tl, 'cap', false);
  const speed = useValue(tl, 'speed', 90);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={20} y={14} width={110} height={44} color="#cfd6dc" />
      <Tree x={250} y={40} size={1.1} />
      <Tree x={300} y={196} size={1} />
      <Road layout="straight" />
      {CARS.map((c, i) => (
        <Actor key={c.id} id={c.id} initial={startPose(LEGS[i]!.first)}>
          <Vehicle kind="car" color={c.color} signals={c.id === 'V4' ? { hazard: true } : {}} />
          <g transform="translate(0 -23)">
            <Label x={0} y={0} text={c.id} size={11.5} pad={8} />
          </g>
          {c.id === 'V4' && <HazardGlow id="hz" length={36} width={18} />}
        </Actor>
      ))}
      <Actor id="V5" initial={startPose(v5a)}>
        <Vehicle kind="car" color={palette.red} />
        <g transform="translate(0 -23)">
          <Label x={0} y={0} text="V5" size={11.5} pad={8} />
        </g>
      </Actor>
      <Label x={296} y={24} text={`${speed} km/h`} size={14} pad={16} />
      <Caption lines={['File ininterrompue']} visible={cap} />
    </SceneFrame>
  );
}
