import { Actor, drive, fade, palette, par, Pedestrian, polyline, SceneFrame, seq, set, startPose, useTimeline, useValue, Vehicle, wait, FONT_FAMILY } from './kit';
import { Ban, Fade, Label } from './equip-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Vidange à la maison',
  desc: 'Vue de dessus : un particulier range son huile de vidange dans un bidon et l\'emmène en déchèterie.',
} as const;

const CAR_Y = 158;
const STANDS: readonly (readonly [number, number])[] = [
  [148, CAR_Y - 22],
  [148, CAR_Y + 22],
  [194, CAR_Y - 22],
  [194, CAR_Y + 22],
];
const carRun = polyline([[170, CAR_Y], [332, CAR_Y]]);
const drum = polyline([[62, CAR_Y], [116, CAR_Y]]);
const owner = polyline([[100, 136], [126, 134]]);

const STEPS = [
  par(
    seq(wait(500), drive('cap', polyline([[30, -26], [0, 0]]), 1400, 'easeOut'), set('closed', true)),
    seq(wait(3000), par(drive('drum', drum, 1800, 'easeInOut'), drive('owner', owner, 1800, 'easeInOut')), fade('drum', 0, 350)),
    seq(wait(5400), drive('car', carRun, 2100, 'easeIn')),
    seq(wait(5200), set('i', 1), wait(500), set('i', 2), wait(500), set('i', 3)),
  ),
  wait(300),
] as const;

function Panel({ x, label, visible, children }: { x: number; label: string; visible: boolean; children: React.ReactNode }) {
  return (
    <Fade visible={visible}>
      <g transform={`translate(${x} 52)`}>
        <rect x={-30} y={-26} width={60} height={52} rx={10} fill={palette.white} stroke={palette.grayLight} strokeWidth={2} />
        {children}
        <Ban x={0} y={-1} r={20} />
      </g>
      <Label x={x} y={92} text={label} size={12} pad={10} />
    </Fade>
  );
}

function Drain() {
  return (
    <g>
      <circle r={15} fill="#6b7280" stroke="#3d4148" strokeWidth={2} />
      {[-8, -3, 2, 7].map((o) => (
        <line key={o} x1={-11} y1={o} x2={11} y2={o} stroke="#3d4148" strokeWidth={2} />
      ))}
    </g>
  );
}
function Bin() {
  return (
    <g>
      <rect x={-10} y={-10} width={20} height={22} rx={3} fill="#3fa34d" stroke="#2c7a37" strokeWidth={1.5} />
      <rect x={-13} y={-15} width={26} height={6} rx={2} fill="#2c7a37" />
      <path d="M-4 -4 V8 M0 -4 V8 M4 -4 V8" stroke="#2c7a37" strokeWidth={1.5} />
    </g>
  );
}
function Garden() {
  return (
    <g>
      <line x1={0} y1={2} x2={0} y2={14} stroke="#3fa34d" strokeWidth={3} />
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} cx={7 * Math.cos((a * Math.PI) / 180)} cy={-4 + 7 * Math.sin((a * Math.PI) / 180)} r={5} fill="#ff8fc7" />
      ))}
      <circle cx={0} cy={-4} r={4} fill={palette.gold} />
    </g>
  );
}

/** Garage: used oil capped in its drum, taken to the recycling centre; sewer, bin and garden crossed out. */
export default function Vidange({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const i = useValue(tl, 'i', 0);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl} background="#d6d3cc">
      <rect x={0} y={0} width={360} height={16} fill="#8b8f96" />
      {[60, 120, 180, 240].map((x) => (
        <line key={x} x1={x} y1={16} x2={x} y2={240} stroke="#c6c2b8" strokeWidth={2} />
      ))}
      <rect x={298} y={0} width={62} height={240} fill={palette.asphalt} />
      <rect x={292} y={0} width={8} height={116} fill="#6f7780" />
      <rect x={292} y={204} width={8} height={36} fill="#6f7780" />
      <rect x={282} y={26} width={76} height={22} rx={5} fill={palette.blue} stroke={palette.white} strokeWidth={1.5} />
      <text x={320} y={37.5} textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={800} fill={palette.white} fontFamily={FONT_FAMILY}>
        Déchèterie
      </text>
      {STANDS.map(([x, y]) => (
        <rect key={`${x}${y}`} x={x - 4} y={y - 4} width={8} height={8} rx={1.5} fill={palette.gold} stroke="#b08a00" strokeWidth={1} />
      ))}
      <Actor id="car" initial={startPose(carRun)}>
        <g transform="scale(1.7)">
          <Vehicle kind="car" color="#9aa2ab" />
        </g>
      </Actor>
      <Actor id="drum" initial={startPose(drum)}>
        <circle r={17} fill="#3f4650" stroke="#2b2f36" strokeWidth={2} />
        <circle r={12} fill="#14161a" />
        <circle cx={-4} cy={-4} r={3} fill="#2b2f36" />
        <Actor id="cap" initial={{ x: 30, y: -26, angle: 0 }}>
          <circle r={13} fill={palette.blue} stroke={palette.blueDark} strokeWidth={2} />
          <circle r={5} fill={palette.blueDark} />
        </Actor>
        <g transform="translate(0 30)">
          <Label x={0} y={0} text="Huile usagée" size={12} />
        </g>
      </Actor>
      <Actor id="owner" initial={startPose(owner)}>
        <g transform="scale(1.35)">
          <Pedestrian kind="adult" color="#ff9600" />
        </g>
      </Actor>
      <Panel x={44} label="Égout" visible={i >= 1}>
        <Drain />
      </Panel>
      <Panel x={112} label="Poubelle" visible={i >= 2}>
        <Bin />
      </Panel>
      <Panel x={180} label="Jardin" visible={i >= 3}>
        <Garden />
      </Panel>
    </SceneFrame>
  );
}
