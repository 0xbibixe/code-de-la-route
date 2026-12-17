import { SceneFrame, useTimeline, wait } from './kit';
import { Belt, CabinShell, Caption, Person, ScrollRoad, Seat, Tag, useAmbient } from './dispositions-legales/shared';
import type { SceneProps } from './types';

const TITLE = 'Passager arrière sans ceinture';
const DESC = "Vue de dessus d'une voiture : le conducteur est attaché, le passager arrière adulte n'est pas attaché.";

const DRIVER = { x: 212, y: 96 };
const REAR_LEFT = { x: 150, y: 88 };
const ADULT_SCALE = 2;
const SHOULDER = 6.2 * ADULT_SCALE;

/** The car stays put on screen while the road slides underneath, for 5 s. */
const STEPS = [wait(5000)] as const;

/** Cut-away of a moving car: the driver wears the belt (green), the rear-left adult does not (red, blinking). */
export default function DispositionsLegalesPassagerSansCeinture({ playing, onEnd }: SceneProps) {
  const tl = useTimeline(STEPS, { playing, onEnd });
  const ambient = useAmbient(playing);
  return (
    <SceneFrame title={TITLE} desc={DESC} timeline={tl}>
      <ScrollRoad active={ambient} />
      <CabinShell />
      <Seat x={212} y={96} />
      <Seat x={212} y={144} />
      <Seat x={150} y={88} />
      <Seat x={150} y={120} />
      <Seat x={150} y={152} />
      <g transform={`translate(${DRIVER.x} ${DRIVER.y})`}>
        <Person color="#1cb0f6" scale={ADULT_SCALE} />
      </g>
      <g transform={`translate(${REAR_LEFT.x} ${REAR_LEFT.y})`}>
        <Person color="#ff9600" hair="#2b2f36" scale={ADULT_SCALE} />
      </g>
      <Belt x={DRIVER.x} y={DRIVER.y} ry={SHOULDER} fastened active={ambient} />
      <Belt x={REAR_LEFT.x} y={REAR_LEFT.y} ry={SHOULDER} fastened={false} active={ambient} />
      <Tag x={DRIVER.x + 22} y={46} lines={['Attaché']} fill="#58cc02" stroke="#43a302" textColor="#ffffff" minWidth={64} />
      <Tag x={REAR_LEFT.x - 20} y={46} lines={['Non attaché']} fill="#ff4b4b" stroke="#d33a3a" textColor="#ffffff" minWidth={84} />
      <Caption text="Passager arrière non attaché" />
    </SceneFrame>
  );
}
