import { palette, Pedestrian, SceneFrame, seq, set, useTimeline, useValue, Vehicle, wait } from './kit';
import { Ban, Caption, Label, Speech } from './equip-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Suppression d\u2019un dispositif antipollution',
  desc: 'Vue de dessus d\'un atelier : un mécanicien propose de supprimer le dispositif antipollution d\'une voiture.',
} as const;

const STEPS = [seq(wait(400), set('say', true), wait(1700), set('ban', true), wait(1000), set('cap', true), wait(2100))] as const;

function Lift() {
  return (
    <g data-testid="lift">
      <rect x={112} y={86} width={136} height={12} rx={3} fill="#59606a" />
      <rect x={112} y={144} width={136} height={12} rx={3} fill="#59606a" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={116 + i * 22} y={88} width={9} height={8} fill="#ffc800" />
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={116 + i * 22} y={146} width={9} height={8} fill="#ffc800" />
      ))}
    </g>
  );
}

function Exhaust() {
  return (
    <g data-testid="exhaust">
      <rect x={118} y={118.5} width={112} height={5} rx={2.5} fill="#3d4148" />
      <rect x={196} y={113} width={26} height={16} rx={6} fill="#6b7280" stroke="#3d4148" strokeWidth={1.5} />
      <rect x={126} y={112} width={22} height={18} rx={5} fill="#6b7280" stroke="#3d4148" strokeWidth={1.5} />
    </g>
  );
}

/** Workshop: the mechanic proposes to "empty" the particulate filter; a red bar crosses the device. */
export default function FapGarage({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const say = useValue(tl, 'say', false);
  const ban = useValue(tl, 'ban', false);
  const cap = useValue(tl, 'cap', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl} background="#d9d4ca">
      <rect x={0} y={0} width={360} height={14} fill="#8b8f96" />
      {[60, 120, 180, 240, 300].map((x) => (
        <line key={x} x1={x} y1={14} x2={x} y2={240} stroke="#cbc5b9" strokeWidth={2} />
      ))}
      {[70, 130, 190].map((y) => (
        <line key={y} x1={0} y1={y} x2={360} y2={y} stroke="#cbc5b9" strokeWidth={2} />
      ))}
      <Lift />
      <g transform="translate(180 121) scale(2.5)" opacity={0.55}>
        <Vehicle kind="car" color="#9aa2ab" />
      </g>
      <Exhaust />
      <line x1={209} y1={112} x2={209} y2={82} stroke={palette.ink} strokeWidth={1.8} strokeDasharray="4 3" />
      <Label x={209} y={72} text="FAP" size={12} />
      <Ban x={209} y={121} r={19} visible={ban} />
      <g transform="translate(66 121) scale(1.55)">
        <Pedestrian kind="adult" color="#ff9600" />
      </g>
      <g transform="translate(306 121) rotate(180) scale(1.55)">
        <Pedestrian kind="adult" color={palette.blue} />
      </g>
      <Speech x={72} y={48} lines={['On vide le', 'filtre ?']} to={[66, 106]} visible={say} />
      <Caption lines={['Transformation supprimant', 'un dispositif antipollution']} visible={cap} />
    </SceneFrame>
  );
}
