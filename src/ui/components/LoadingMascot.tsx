import { Mascot } from './Mascot';

/** Loading state (e.g. a Suspense fallback): Étincelle thinking, announced politely. */
export function LoadingMascot({ text = 'Chargement…' }: { text?: string }) {
  return (
    <div className="loading" role="status">
      <Mascot mood="thinking" size={96} />
      <p className="muted">{text}</p>
    </div>
  );
}
