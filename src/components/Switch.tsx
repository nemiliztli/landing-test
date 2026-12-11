import { useId } from 'react';

export type SwitchProps = {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export function Switch({ label, description, checked, onChange }: SwitchProps) {
  const id = useId();
  const descId = `${id}-desc`;
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <label htmlFor={id} className="font-bold">
          {label}
        </label>
        {description && (
          <p id={descId} className="text-small text-fg-muted">
            {description}
          </p>
        )}
      </div>
      <span className="relative inline-flex min-h-11 items-center gap-2">
        <input
          id={id}
          type="checkbox"
          role="switch"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-describedby={description ? descId : undefined}
          className="peer absolute inset-0 m-0 size-full cursor-pointer opacity-0"
        />
        <span
          aria-hidden
          className="relative h-6 w-11 rounded-full border-2 border-edge bg-paper transition-colors after:absolute after:top-0.5 after:left-0.5 after:size-4 after:rounded-full after:bg-ink after:transition-transform peer-checked:border-forest peer-checked:bg-forest peer-checked:after:translate-x-5 peer-checked:after:bg-warm peer-focus-visible:outline-3 peer-focus-visible:outline-focus peer-focus-visible:outline-offset-2"
        />
        <span aria-hidden className="w-7 text-small">
          {checked ? 'On' : 'Off'}
        </span>
      </span>
    </div>
  );
}
