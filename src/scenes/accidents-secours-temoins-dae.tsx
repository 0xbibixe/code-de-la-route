import { Actor, Building, drive, palette, par, Pedestrian, polyline, SceneFrame, seq, set, startPose, useTimeline, useValue, wait } from './kit';
import { CallBadge, Caption, Compressions, Fade, Lying, makeZoom } from './accidents-secours-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Plusieurs témoins : alerte, DAE et massage',
  desc: "Vue de dessus : une victime allongée sur le dos sur un trottoir ; le secouriste est à genoux et comprime sa poitrine, un deuxième témoin téléphone, un troisième court vers une armoire murale portant un logo de défibrillateur.",
} as const;

const Z = makeZoom(205, 112, 1.35);
const VICTIM = { x: 205, y: 132 } as const;
const CABINET = { x: 128, y: 70 } as const;
const toCabinet = polyline([[256, 152], [160, 100], [132, 84]]);
const back = polyline([[132, 84], [168, 122], [186, 150]]);
const A_COLOR = palette.blue;
const B_COLOR = palette.gold;
const C_COLOR = palette.green;

const STEPS = [
  par(
    seq(wait(1000), set('a', true), wait(7000)),
    seq(wait(2000), set('b', true), wait(6000)),
    seq(wait(3000), set('cgo', true), drive('c', toCabinet, 2000, 'easeInOut'), set('open', true), set('dae', true), wait(300), drive('c', back, 2600, 'easeInOut')),
    seq(wait(1500), set('cprOn', true), wait(6500), set('cprOn', false)),
  ),
] as const;

/** DAE logo: green square, white heart, bolt. */
function DaeLogo({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`} data-testid="dae-logo">
      <rect x={-9} y={-9} width={18} height={18} rx={3} fill={palette.green} stroke={palette.white} strokeWidth={1.4} />
      <path d="M0 5 C-7 0 -5 -6 0 -3 C5 -6 7 0 0 5 Z" fill={palette.white} />
      <path d="M1 -6 L-2 0 L1 0 L-1 5" fill="none" stroke={palette.green} strokeWidth={1.4} strokeLinejoin="round" />
    </g>
  );
}

/** Several witnesses: one compresses, one calls, one runs for the defibrillator. */
export default function AccidentsSecoursTemoinsDae({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const a = useValue(tl, 'a', false);
  const b = useValue(tl, 'b', false);
  const open = useValue(tl, 'open', false);
  const cgo = useValue(tl, 'cgo', false);
  const dae = useValue(tl, 'dae', false);
  const cprOn = useValue(tl, 'cprOn', false);
  const bPt = Z.pt(292, 112);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl} background={palette.sidewalk}>
      <g transform={Z.transform}>
        <rect x={0} y={196} width={360} height={50} fill={palette.asphalt} />
        <Building x={-10} y={-20} width={380} height={80} color="#e9d9c4" />
        <rect x={180} y={50} width={90} height={12} rx={2} fill={palette.red} opacity={0.85} />
        <g data-testid="cabinet" transform={`translate(${CABINET.x} ${CABINET.y})`}>
          <rect x={-13} y={-8} width={26} height={19} rx={3} fill={open ? palette.grayLight : palette.white} stroke={palette.green} strokeWidth={2} />
          <DaeLogo x={0} y={1} size={open ? 0.4 : 0.8} />
        </g>
        <g transform={`translate(${VICTIM.x} ${VICTIM.y})`}>
          <Lying color={palette.red} scale={1} />
        </g>
        <Compressions x={VICTIM.x + 1} y={VICTIM.y - 2} angle={90} active={cprOn} />
        <Actor id="c" initial={startPose(toCabinet)}>
          <Pedestrian kind="adult" color={C_COLOR} />
          {dae && <DaeLogo x={11} y={0} size={0.9} />}
        </Actor>
        <g transform={`translate(${VICTIM.x} ${VICTIM.y - 22}) rotate(90)`}>
          <Fade visible={a}>
            <Pedestrian kind="adult" color={A_COLOR} />
          </Fade>
        </g>
        <g transform="translate(292 134) rotate(180)">
          <Fade visible={b}>
            <Pedestrian kind="adult" color={B_COLOR} />
          </Fade>
        </g>
      </g>
      <CallBadge x={bPt[0]} y={bPt[1] - 10} visible={b} />
      <Caption x={10} y={216} anchor="left" lines={['A : compressions']} dot={A_COLOR} visible={a} />
      <Caption x={142} y={216} anchor="left" lines={['B : alerte']} dot={B_COLOR} visible={b} />
      <Caption x={236} y={216} anchor="left" lines={['C : DAE']} dot={C_COLOR} visible={cgo} />
    </SceneFrame>
  );
}
