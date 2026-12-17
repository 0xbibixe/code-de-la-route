interface ReadinessGaugeProps {
  value: number;
  /** Shown above the bar; also part of the accessible name. */
  title: string;
}

const verdict = (v: number): string =>
  v >= 85 ? 'Prêt à tenter le quiz' : v >= 50 ? 'En bonne voie' : v > 0 ? 'Les bases se posent' : 'Pas encore commencé';

/** Readiness for the official quiz (courseReadiness, 0..100). An estimate, never a promise. */
export function ReadinessGauge({ value, title }: ReadinessGaugeProps) {
  const v = Math.round(Math.min(100, Math.max(0, value)));
  return (
    <div className="gauge">
      <div className="gauge__head">
        <span className="gauge__title">{title}</span>
        <span className="gauge__value">{v} %</span>
      </div>
      <div
        className="gauge__track"
        role="meter"
        aria-label={`Préparation au quiz officiel : ${title}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={v}
        aria-valuetext={`${v} %, ${verdict(v).toLowerCase()}`}
      >
        <span className="gauge__fill" style={{ width: `${v}%` }} />
        <span className="gauge__mark" style={{ left: '85%' }} aria-hidden="true" />
      </div>
      <span className="gauge__verdict">{verdict(v)}</span>
    </div>
  );
}
