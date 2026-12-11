import { useId, type Ref } from 'react';

export type TextFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
  error?: string;
  type?: 'text' | 'email';
  multiline?: boolean; // textarea
  rows?: number; // default 3
  autoComplete?: string;
  name?: string;
  inputRef?: Ref<HTMLInputElement>; // single-line only, used to focus on error
};

const CONTROL =
  'min-h-11 w-full rounded-sm border-2 border-edge bg-paper px-3 py-2 text-body text-ink aria-invalid:border-error';

export function TextField({
  label,
  value,
  onChange,
  hint,
  error,
  type = 'text',
  multiline = false,
  rows = 3,
  autoComplete,
  name,
  inputRef,
}: TextFieldProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(' ') || undefined;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-small font-bold">
        {label}
      </label>
      {hint && (
        <p id={hintId} className="text-small italic text-fg-muted">
          {hint}
        </p>
      )}
      {multiline ? (
        <textarea
          id={id}
          name={name}
          rows={rows}
          value={value}
          autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)}
          aria-describedby={describedBy}
          aria-invalid={error ? true : undefined}
          className={CONTROL}
        />
      ) : (
        <input
          id={id}
          ref={inputRef}
          name={name}
          type={type}
          value={value}
          autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)}
          aria-describedby={describedBy}
          aria-invalid={error ? true : undefined}
          className={CONTROL}
        />
      )}
      {error && (
        <p id={errorId} className="text-small font-bold text-error">
          {error}
        </p>
      )}
    </div>
  );
}
