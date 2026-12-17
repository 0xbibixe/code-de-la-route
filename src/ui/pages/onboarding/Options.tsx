import { useId } from 'react';
import type { Choice } from './flow';

interface CommonProps<T extends string | number> {
  legend: string;
  options: readonly Choice<T>[];
  /** Option marked « Conseillé » (a hint, never preselected). */
  suggested?: T;
}

/** One native radio per option, styled as a card: arrows, Space and screen readers work as usual. */
export function SingleOptions<T extends string | number>({
  legend,
  options,
  value,
  onChange,
  suggested,
}: CommonProps<T> & { value: T | null; onChange: (v: T) => void }) {
  const name = useId();
  return (
    <fieldset className="onb-options">
      <legend className="visually-hidden">{legend}</legend>
      {options.map((o) => (
        <label key={String(o.value)} className="onb-card">
          <input
            type="radio"
            className="onb-card__input"
            name={name}
            checked={o.value === value}
            onChange={() => onChange(o.value)}
          />
          <span className="onb-card__body">
            <span className="onb-card__label">{o.label}</span>
            {o.hint && <span className="onb-card__hint">{o.hint}</span>}
            {o.value === suggested && <span className="onb-card__tag">Conseillé</span>}
          </span>
        </label>
      ))}
    </fieldset>
  );
}

/** Checkbox cards (several answers allowed, none required). */
export function MultiOptions<T extends string>({
  legend,
  options,
  values,
  onToggle,
}: CommonProps<T> & { values: readonly T[]; onToggle: (v: T) => void }) {
  return (
    <fieldset className="onb-options">
      <legend className="visually-hidden">{legend}</legend>
      {options.map((o) => (
        <label key={o.value} className="onb-card onb-card--multi">
          <input
            type="checkbox"
            className="onb-card__input"
            checked={values.includes(o.value)}
            onChange={() => onToggle(o.value)}
          />
          <span className="onb-card__body">
            <span className="onb-card__label">{o.label}</span>
            <span className="onb-card__box" aria-hidden="true" />
          </span>
        </label>
      ))}
    </fieldset>
  );
}
