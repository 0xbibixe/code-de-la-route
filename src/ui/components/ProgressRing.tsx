import type { CSSProperties, ReactNode } from 'react';
import { MOTION_ASSET_URLS } from '../../assets/motion';

const BURST_SPARKS = 8;
const BURST_DISTANCE = 82;

interface ProgressRingProps {
  value: number;
  max: number;
  label: string;
  /** Human-readable value, e.g. "12 XP sur 30". */
  valueText: string;
  size?: number;
  stroke?: number;
  children?: ReactNode;
  /** Goal just reached: fill from `fillFrom`, pulse, and release 8 sparks (motion spec §9). */
  burst?: boolean;
  /** Ratio (0-1) the burst fill starts from. */
  fillFrom?: number;
}

function Burst() {
  return (
    <span className="ring__burst" aria-hidden="true">
      {Array.from({ length: BURST_SPARKS }, (_, i) => {
        const a = ((i * 45 - 90) * Math.PI) / 180;
        const style = {
          '--pa-dx': `${Math.round(Math.cos(a) * BURST_DISTANCE)}px`,
          '--pa-dy': `${Math.round(Math.sin(a) * BURST_DISTANCE)}px`,
          animationDelay: '700ms',
        } as CSSProperties;
        return <img key={i} src={MOTION_ASSET_URLS.spark} width={16} height={16} alt="" className="pa-anim-burst" style={style} />;
      })}
    </span>
  );
}

/** Circular progress with a spark at the leading edge. Exposed as a progressbar. */
export function ProgressRing(props: ProgressRingProps) {
  const { value, max, label, valueText, size = 148, stroke = 12, children, burst = false, fillFrom = 0 } = props;
  const r = (size - stroke) / 2 - 4;
  const ratio = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0;
  const angle = ratio * 2 * Math.PI - Math.PI / 2;
  const cx = size / 2 + r * Math.cos(angle);
  const cy = size / 2 + r * Math.sin(angle);
  return (
    <div
      className={burst ? 'ring pa-anim-ring-pulse' : 'ring'}
      data-burst={burst || undefined}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={Math.min(value, max)}
      aria-valuetext={valueText}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle className="ring__track" cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} fill="none" />
        <circle
          className={burst ? 'ring__fill pa-anim-ring-fill' : 'ring__fill'}
          style={burst ? ({ '--pa-ring-from': 1 - Math.min(1, Math.max(0, fillFrom)) } as CSSProperties) : undefined}
          cx={size / 2}
          cy={size / 2}
          r={r}
          strokeWidth={stroke}
          fill="none"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - ratio}
          strokeLinecap="round"
          opacity={ratio > 0 || burst ? 1 : 0}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
        {ratio > 0 && <circle className="ring__spark" cx={cx} cy={cy} r={stroke / 2 + 2} />}
      </svg>
      <div className="ring__center">{children}</div>
      {burst ? <Burst /> : null}
    </div>
  );
}
