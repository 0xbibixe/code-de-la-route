import { Actor, Building, drive, pathFrom, par, Road, SceneFrame, seq, set, startPose, Tree, useTimeline, useValue, Vehicle, wait, palette } from './kit';
import { Caption, Fade, Officer } from './equip-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Casque non attaché',
  desc: 'Vue de dessus : un motard roule en agglomération, casque posé sur la tête mais sangle détachée ; un agent lui fait signe de s\'arrêter.',
} as const;

const MOTO = pathFrom(195, 270).line(195, 170).curve(195, 140, 203, 130, 204, 112).build();

const STEPS = [
  par(
    drive('moto', MOTO, 4200, 'easeOut'),
    seq(wait(1400), set('icon', true)),
    seq(wait(2300), set('arm', true)),
    seq(wait(3200), set('cap', true)),
  ),
  wait(1500),
] as const;

function HelmetPanel({ visible }: { visible: boolean }) {
  return (
    <Fade visible={visible}>
      <g transform="translate(78 150)" data-testid="helmet-icon">
        <rect x={-50} y={-44} width={100} height={92} rx={14} fill={palette.white} stroke={palette.grayLight} strokeWidth={2} />
        <path d="M-26 6 A26 26 0 0 1 26 6 Z" fill={palette.blue} stroke={palette.blueDark} strokeWidth={2} />
        <path d="M-26 6 H26 V12 H-26 Z" fill={palette.blueDark} />
        <path d="M-9 -12 A20 20 0 0 1 12 -14 L12 -2 L-9 -2 Z" fill="#d4effc" />
        <g stroke={palette.red} strokeWidth={4} strokeLinecap="round" fill="none">
          <path d="M-19 12 V32" />
          <path d="M19 12 V32" />
        </g>
        <g stroke={palette.red} strokeWidth={3} strokeLinecap="round">
          <line x1={-19} y1={35} x2={-12} y2={42} />
          <line x1={-12} y1={35} x2={-19} y2={42} />
          <line x1={12} y1={35} x2={19} y2={42} />
          <line x1={19} y1={35} x2={12} y2={42} />
        </g>
      </g>
    </Fade>
  );
}

/** Rider with the helmet strap undone, a police officer raises an arm. */
export default function MotardCasque({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const icon = useValue(tl, 'icon', false);
  const arm = useValue(tl, 'arm', false);
  const cap = useValue(tl, 'cap', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={12} y={8} width={120} height={64} color="#d8c9b8" />
      <Building x={246} y={10} width={100} height={52} color="#cfd6dc" />
      <Building x={248} y={150} width={98} height={52} color="#d8c9b8" />
      <Tree x={236} y={128} size={0.9} />
      <rect x={210} y={0} width={24} height={240} fill={palette.sidewalk} />
      <rect x={126} y={0} width={24} height={240} fill={palette.sidewalk} />
      <Road arms={['N', 'S']} />
      <HelmetPanel visible={icon} />
      <Actor id="moto" initial={startPose(MOTO)}>
        <g transform="scale(1.9)">
          <Vehicle kind="moto" color={palette.red} />
        </g>
      </Actor>
      <Officer x={222} y={96} angle={180} raised={arm} />
      <Caption lines={['Casque non attaché']} visible={cap} />
    </SceneFrame>
  );
}
