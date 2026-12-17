import { useId, type ReactNode } from 'react';

export interface ChoiceOption<T extends string | number> {
  value: T;
  label: string;
  hint?: ReactNode;
}

interface ChoiceGroupProps<T extends string | number> {
  legend: string;
  options: readonly ChoiceOption<T>[];
  value: T;
  onChange: (v: T) => void;
  layout?: 'row' | 'stack';
  hideLegend?: boolean;
}

/** Native radio group styled as selectable tiles (keyboard arrows work out of the box). */
export function ChoiceGroup<T extends string | number>({
  legend,
  options,
  value,
  onChange,
  layout = 'row',
  hideLegend,
}: ChoiceGroupProps<T>) {
  const name = useId();
  return (
    <fieldset className={`choices choices--${layout}`} role="radiogroup" aria-label={legend}>
      <legend className={hideLegend ? 'visually-hidden' : 'choices__legend'}>{legend}</legend>
      {options.map((o) => (
        <label key={String(o.value)} className="choice">
          <input
            type="radio"
            name={name}
            className="choice__input"
            checked={o.value === value}
            onChange={() => onChange(o.value)}
          />
          <span className="choice__body">
            <span className="choice__label">{o.label}</span>
            {o.hint && <span className="choice__hint">{o.hint}</span>}
          </span>
        </label>
      ))}
    </fieldset>
  );
}

interface SwitchProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}

export function Switch({ label, description, checked, onChange }: SwitchProps) {
  const id = useId();
  return (
    <div className="switch-row">
      <span className="switch-row__text">
        <span id={`${id}-l`} className="switch-row__label">
          {label}
        </span>
        {description && (
          <span id={`${id}-d`} className="switch-row__desc">
            {description}
          </span>
        )}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={`${id}-l`}
        aria-describedby={description ? `${id}-d` : undefined}
        className="switch"
        onClick={() => onChange(!checked)}
      >
        <span className="switch__thumb" />
        <span className="switch__state" aria-hidden="true">
          {checked ? 'Oui' : 'Non'}
        </span>
      </button>
    </div>
  );
}
