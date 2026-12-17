import { Actor, drive, par, polyline, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait, palette } from './kit';
import { Caption, DUAL, DualRoad, Radar } from './equip-parts';
import { FONT_FAMILY } from './kit';
import type { SceneProps } from './types';

export const meta = {
  title: 'Pic de pollution : vitesse abaissée',
  desc: 'Vue de dessus d\'une route avec panneau à message variable indiquant pic de pollution et vitesse 90 ; des voitures roulent en file.',
} as const;

const SLOW = DUAL.slowY;
const FILE = [
  { id: 'c1', kind: 'car', x: 270, color: '#ffffff' },
  { id: 'c2', kind: 'car', x: 212, color: '#ff4b4b' },
  { id: 'c3', kind: 'car', x: 154, color: '#2b2f36' },
  { id: 'tr', kind: 'truck', x: 80, color: '#ffc800' },
] as const;
const LEGS = FILE.map((f) => ({ ...f, path: polyline([[f.x, SLOW], [f.x + 45, SLOW]]) }));
const blueRun = polyline([[-60, DUAL.fastY], [335, DUAL.fastY]]);

const STEPS = [
  par(
    ...LEGS.map((l) => drive(l.id, l.path, 6200, 'linear')),
    seq(wait(500), set('cap', true)),
    seq(wait(3800), drive('blue', blueRun, 2000, 'linear')),
    seq(wait(5500), set('flash', true)),
  ),
] as const;

function Panel() {
  return (
    <g data-testid="vms">
      <rect x={30} y={196} width={4} height={14} fill={palette.gray} />
      <rect x={156} y={196} width={4} height={14} fill={palette.gray} />
      <rect x={14} y={182} width={162} height={46} rx={7} fill="#15181c" stroke={palette.gray} strokeWidth={2} />
      <text x={95} y={197} textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={800} fill="#ffb21a" fontFamily={FONT_FAMILY}>
        PIC DE POLLUTION
      </text>
      <text x={95} y={216} textAnchor="middle" dominantBaseline="central" fontSize={14} fontWeight={800} fill="#ffb21a" fontFamily={FONT_FAMILY}>
        VITESSE 90
      </text>
    </g>
  );
}

/** Dual carriageway at a pollution peak: the file keeps to 90, a blue car speeds past and is flashed. */
export default function PicVitesse({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const cap = useValue(tl, 'cap', false);
  const flash = useValue(tl, 'flash', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Tree x={40} y={26} size={1} />
      <Tree x={300} y={30} size={1.1} />
      <DualRoad />
      <Panel />
      <Radar x={300} y={190} flash={flash} />
      {LEGS.map((l) => (
        <Actor key={l.id} id={l.id} initial={startPose(l.path)}>
          <Vehicle kind={l.kind} color={l.color} />
        </Actor>
      ))}
      <Actor id="blue" initial={startPose(blueRun)}>
        <Vehicle kind="car" color={palette.blue} />
      </Actor>
      <Caption lines={['110 − 20 = 90']} y={10} visible={cap} />
    </SceneFrame>
  );
}
