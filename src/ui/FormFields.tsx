import {useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes} from 'react';
import {useI18n} from '../lib/i18n';

interface FieldShellProps {
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: (ids: {id: string; describedBy?: string; invalid: boolean}) => ReactNode;
}

/** Estrutura comum dos campos: etiqueta, obrigatório, erro (aria-live) e ajuda. */
export function Field({label, required, error, hint, children}: FieldShellProps) {
  const {t} = useI18n();
  const id = useId();
  const errId = `${id}-err`;
  const hintId = `${id}-hint`;
  const describedBy = [error ? errId : '', hint ? hintId : ''].filter(Boolean).join(' ') || undefined;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
        {required ? (
          <span className="ml-1 text-earth" title={t.booking.required} aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      {children({id, describedBy, invalid: Boolean(error)})}
      {hint ? (
        <p id={hintId} className="mt-1 text-xs text-muted">
          {hint}
        </p>
      ) : null}
      <p id={errId} role={error ? 'alert' : undefined} className="mt-1 min-h-[1.25rem] text-sm text-[#9b2c2c]">
        {error}
      </p>
    </div>
  );
}

const control = 'block w-full min-h-12 border bg-white px-3.5 py-3 text-base text-ink placeholder:text-muted focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest';

export function TextField({label, required, error, hint, ...rest}: {label: string; required?: boolean; error?: string; hint?: string} & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <Field label={label} required={required} error={error} hint={hint}>
      {({id, describedBy, invalid}) => (
        <input id={id} aria-describedby={describedBy} aria-invalid={invalid} aria-required={required} className={`${control} ${invalid ? 'border-[#9b2c2c]' : 'border-sand'}`} {...rest} />
      )}
    </Field>
  );
}

export function SelectField({label, required, error, children, ...rest}: {label: string; required?: boolean; error?: string; children: ReactNode} & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <Field label={label} required={required} error={error}>
      {({id, describedBy, invalid}) => (
        <select id={id} aria-describedby={describedBy} aria-invalid={invalid} aria-required={required} className={`${control} ${invalid ? 'border-[#9b2c2c]' : 'border-sand'}`} {...rest}>
          {children}
        </select>
      )}
    </Field>
  );
}

export function CheckboxGroup({legend, options, value, onChange}: {legend: string; options: {id: string; label: string; locked?: boolean; note?: string}[]; value: string[]; onChange: (next: string[]) => void}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium text-ink">{legend}</legend>
      <div className="space-y-1">
        {options.map((o) => (
          <label key={o.id} className={`flex min-h-11 items-center gap-3 text-base ${o.locked ? 'cursor-default text-muted' : 'cursor-pointer'}`}>
            <input
              type="checkbox"
              className="h-5 w-5 shrink-0 accent-[#294d3c]"
              checked={o.locked ? true : value.includes(o.id)}
              disabled={o.locked}
              onChange={(e) => onChange(e.target.checked ? [...value, o.id] : value.filter((v) => v !== o.id))}
            />
            <span>
              {o.label}
              {o.note ? <span className="ml-2 text-xs font-medium uppercase tracking-wide text-forest">{o.note}</span> : null}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
