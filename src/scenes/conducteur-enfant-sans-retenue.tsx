import { Pedestrian, SceneFrame, seq, set, useTimeline, useValue, wait, par, palette } from './kit';
import { Alert, Caption, Fade } from './conducteur-kit/parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Enfant de 8 ans sans système de retenue',
  desc:
    "Vue de dessus avec le toit de la voiture transparent : un adulte au volant, un enfant de 8 ans assis à l'arrière, " +
    'la ceinture non bouclée et sans réhausseur, un signal d\u2019alerte rouge au-dessus de lui.',
} as const;

const blinkAlert = (cycles: number) =>
  Array.from({ length: cycles }, () => seq(set('alert', true), wait(380), set('alert', false), wait(220)));

const STEPS = [
  par(
    seq(wait(3000), ...blinkAlert(3), set('fixed', true), wait(400), set('cap', true), wait(1600)),
    wait(7000),
  ),
] as const;

const CHILD = { x: 240, y: 176 };

/** Child of 8 without a restraint: the driver is responsible, a booster seat and a buckled belt fix it. */
export default function ConducteurEnfantSansRetenue({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const alert = useValue(tl, 'alert', false);
  const fixed = useValue(tl, 'fixed', false);
  const cap = useValue(tl, 'cap', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl} background="#8c95a1">
      <g stroke={palette.white} strokeWidth={3} opacity={0.75}>
        <line x1={150} y1={0} x2={150} y2={240} />
        <line x1={282} y1={0} x2={282} y2={240} />
      </g>
      <rect x={166} y={16} width={98} height={212} rx={34} fill="#e4ddd2" stroke={palette.blueDark} strokeWidth={6} />
      <rect x={176} y={22} width={78} height={18} rx={7} fill="#bfe6ff" opacity={0.9} />
      <rect x={172} y={44} width={86} height={26} rx={9} fill="#4b5260" />
      <rect x={176} y={206} width={78} height={14} rx={6} fill="#bfe6ff" opacity={0.9} />
      <rect x={176} y={76} width={78} height={124} rx={14} fill={palette.blue} opacity={0.14} stroke={palette.blueDark} strokeWidth={1.5} strokeDasharray="5 4" />
      <rect x={176} y={102} width={32} height={38} rx={8} fill="#8b93a1" />
      <rect x={222} y={102} width={32} height={38} rx={8} fill="#8b93a1" />
      <rect x={176} y={150} width={78} height={50} rx={9} fill="#8b93a1" />
      <circle cx={192} cy={90} r={11} fill="none" stroke={palette.ink} strokeWidth={3.4} />
      <g transform="translate(192 120) rotate(-90) scale(1.9)"><Pedestrian kind="adult" color="#e08a2e" /></g>
      <Fade visible={fixed}>
        <rect x={224} y={160} width={32} height={32} rx={8} fill={palette.orange} stroke="#c97400" strokeWidth={2} data-testid="booster" />
      </Fade>
      <g transform={`translate(${CHILD.x} ${CHILD.y}) rotate(-90) scale(1.8)`}><Pedestrian kind="child" /></g>
      <Fade visible={!fixed}>
        <path d="M258,152 Q248,172 256,196" fill="none" stroke="#2b2f36" strokeWidth={3.2} strokeLinecap="round" data-testid="loose-belt" />
        <rect x={252} y={193} width={9} height={6} rx={1.5} fill={palette.gray} stroke={palette.ink} strokeWidth={1} />
      </Fade>
      <Fade visible={fixed}>
        <line x1={258} y1={152} x2={224} y2={192} stroke={palette.green} strokeWidth={4} strokeLinecap="round" data-testid="buckled-belt" />
        <rect x={218} y={188} width={10} height={8} rx={2} fill={palette.greenDark} stroke={palette.white} strokeWidth={1} />
      </Fade>
      <Alert x={240} y={146} visible={alert} />
      <Fade visible={fixed}>
        <circle cx={240} cy={146} r={10} fill={palette.green} stroke={palette.white} strokeWidth={2} />
        <path d="M235,146 L239,150 L246,142" fill="none" stroke={palette.white} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
      </Fade>
      <Caption x={80} y={66} lines={['Le conducteur', 'est responsable des', 'passagers de moins', 'de 18 ans']} visible={cap} tone="good" />
      <line x1={284} y1={186} x2={254} y2={180} stroke={palette.gray} strokeWidth={2} strokeLinecap="round" />
      <Caption x={316} y={172} lines={['Enfant', 'de 8 ans']} />
    </SceneFrame>
  );
}
