import { Actor, drive, lamp, par, pathFrom, polyline, SceneFrame, seq, startPose, Tree, useTimeline, Vehicle, wait, palette } from './kit';
import { Leader, SignPanel, Streets, Tag } from './signa-parts';
import type { SceneProps } from './types';

export const meta = {
  title: 'Rétrécissement avec B15 et ligne d’alternat',
  desc: 'Voiture bleue à l’entrée d’un pont à voie unique, B15 et ligne d’alternat. Une camionnette engagée en sens inverse passe ; la voiture attend puis s’engage.',
} as const;

const LANE_E = 135;
const LANE_W = 105;
const LINE_X = 118;

const approach = polyline([[-30, LANE_E], [96, LANE_E]]);
const cross = pathFrom(96, LANE_E).line(112, LANE_E).curve(130, LANE_E, 138, 120, 158, 120).line(246, 120).curve(262, 120, 272, LANE_E, 290, LANE_E).line(324, LANE_E).build();
const van = pathFrom(236, 120).line(166, 120).curve(142, 120, 134, LANE_W, 112, LANE_W).line(-70, LANE_W).build();

const STEPS = [
  par(
    seq(drive('ego', approach, 2800, 'easeOut'), wait(2400), drive('ego', cross, 2500, 'easeIn')),
    lamp('ego', 'brake', 2800),
    drive('van', van, 6000, 'linear'),
  ),
  wait(0),
] as const;

/** One-lane bridge, B15: the car yields to the van already on the bridge. */
export default function SignalisationMarqAlternat({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  return (
    <SceneFrame title={meta.title} desc={meta.desc} timeline={tl}>
      <rect x={146} y={0} width={108} height={240} fill="#6fcdf4" />
      <rect x={146} y={0} width={6} height={240} fill="#c9c3bb" />
      <rect x={248} y={0} width={6} height={240} fill="#c9c3bb" />
      <Tree x={40} y={40} size={0.9} />
      <Tree x={318} y={46} size={0.9} />
      <Tree x={100} y={204} size={0.8} />
      <Tree x={304} y={206} size={0.8} />
      <Streets h={{ at: 120, hw: 30, center: 'dashed', from: 0, to: 130 }} />
      <Streets h={{ at: 120, hw: 30, center: 'dashed', from: 270, to: 360 }} />
      <polygon points="130,90 150,103 150,137 130,150" fill={palette.asphalt} />
      <polygon points="270,90 250,103 250,137 270,150" fill={palette.asphalt} />
      <rect x={150} y={103} width={100} height={34} fill={palette.asphalt} />
      <line x1={150} y1={103} x2={250} y2={103} stroke="#9a9086" strokeWidth={4} />
      <line x1={150} y1={137} x2={250} y2={137} stroke="#9a9086" strokeWidth={4} />
      <line x1={LINE_X} y1={122} x2={LINE_X} y2={148} stroke={palette.white} strokeWidth={3} strokeDasharray="5 4" />
      <SignPanel x={100} y={170} code="B15" size={26} />
      <Actor id="van" initial={startPose(van)}>
        <Vehicle kind="van" color="#f5f5f5" />
      </Actor>
      <Actor id="ego" initial={startPose(approach)}>
        <Vehicle kind="car" color="#1cb0f6" />
      </Actor>
      <Leader from={[78, 196]} to={[94, 176]} />
      <Tag x={66} y={208} lines={['B15 : je cède']} />
      <Leader from={[150, 188]} to={[LINE_X + 1, 150]} />
      <Tag x={190} y={204} lines={['Ligne d’effet', 'd’alternat']} />
    </SceneFrame>
  );
}
