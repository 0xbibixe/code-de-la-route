import { Actor, Building, drive, par, pathFrom, polyline, Road, SceneFrame, seq, set, Sign, startPose, Tree, useTimeline, useValue, Vehicle, wait, palette } from './kit';
import { Caption, Officer } from './equip-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Entrée dans une ZFE sans vignette',
  desc: 'Vue de dessus : une voiture sans vignette franchit l\'entrée d\'une zone à faibles émissions et est arrêtée par un agent.',
} as const;

const ZFE_Y = 108;
const toLine = polyline([[195, 272], [195, ZFE_Y]]);
const pullOver = pathFrom(195, ZFE_Y).line(195, 90).curve(195, 66, 221, 78, 221, 42).build();

const STEPS = [
  par(
    seq(drive('car', toLine, 3000, 'easeIn'), drive('car', pullOver, 4400, 'easeOut')),
    seq(wait(3000), set('cap', true)),
    seq(wait(4000), set('arm', true)),
  ),
  wait(400),
] as const;

/** An unmarked car crosses the ZFE line, the officer raises an arm and it pulls over. */
export default function ZfeEntree({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const cap = useValue(tl, 'cap', false);
  const arm = useValue(tl, 'arm', false);
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <Building x={10} y={14} width={112} height={72} color="#d8c9b8" />
      <Building x={14} y={120} width={104} height={64} color="#cfd6dc" />
      <Building x={268} y={16} width={80} height={62} color="#cfd6dc" />
      <Tree x={300} y={190} size={1} />
      <rect x={120} y={0} width={30} height={240} fill={palette.sidewalk} />
      <rect x={210} y={0} width={40} height={240} fill={palette.sidewalk} />
      <Road arms={['N', 'S']} />
      <rect x={210} y={18} width={22} height={82} fill={palette.asphalt} />
      <rect x={150} y={ZFE_Y - 2} width={60} height={4} fill={palette.white} />
      <text transform={`translate(172 ${ZFE_Y + 24}) rotate(-90)`} textAnchor="middle" dominantBaseline="middle" fontSize={13} fontWeight={800} fill={palette.white} opacity={0.95}>
        ZFE
      </text>
      <Sign x={238} y={134} shape="square" label="ZFE" size={36} />
      <Actor id="car" initial={startPose(toLine)}>
        <Vehicle kind="car" color="#9aa2ab" />
      </Actor>
      <Officer x={244} y={58} angle={180} raised={arm} />
      <Caption lines={['Entrée en ZFE : véhicule sans vignette']} visible={cap} />
    </SceneFrame>
  );
}
