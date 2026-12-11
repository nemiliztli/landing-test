import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { STEPS, STEP_LABELS, type Persona, type Step } from '../state';
import { Button } from './Button';

export type DemoMenuProps = {
  persona: Persona;
  step: Step;
  onJump: (step: Step) => void;
  onPersona: (persona: Persona) => void;
  onRestart: () => void;
};

const PERSONAS: { value: Persona; label: string }[] = [
  { value: 'seeker', label: 'Seeker view' },
  { value: 'guide', label: 'Guide view' },
];

export function DemoMenu({ persona, step, onJump, onPersona, onRestart }: DemoMenuProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const jumpId = useId();
  const radioName = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && open) {
      setOpen(false);
      toggleRef.current?.focus();
    }
  };

  return (
    <div onKeyDown={onKeyDown}>
      <Button ref={toggleRef} variant="demo" className="whitespace-nowrap" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(!open)}>
        Demo menu <span className="text-caption max-sm:sr-only">{persona === 'guide' ? 'Guide view' : 'Seeker view'}</span>
      </Button>
      {open && (
        <nav
          id={panelId}
          aria-label="Demo controls"
          className="surface-light absolute right-5 top-full z-10 mt-1 flex w-[min(22rem,calc(100vw-2.5rem))] max-h-[80svh] flex-col gap-5 overflow-auto rounded-md border-2 border-ink p-5 lg:right-12"
        >
          <p className="text-caption italic text-fg-muted">Demo controls. Not part of the product.</p>
          <fieldset>
            <legend className="text-small font-bold">View as</legend>
            {PERSONAS.map((p) => (
              <label key={p.value} className="flex min-h-11 items-center gap-3">
                <input
                  type="radio"
                  name={radioName}
                  value={p.value}
                  checked={persona === p.value}
                  onChange={() => {
                    onPersona(p.value);
                    setOpen(false);
                  }}
                  className="size-5 accent-forest"
                />
                {p.label}
              </label>
            ))}
          </fieldset>
          <div>
            <p id={jumpId} className="text-small font-bold">
              Jump to a step
            </p>
            <ol aria-labelledby={jumpId} className="list-decimal pl-6">
              {STEPS.map((s) => {
                const current = persona === 'seeker' && s === step;
                return (
                  <li key={s}>
                    <button
                      type="button"
                      className={`min-h-11 text-left underline-offset-4 hover:underline ${current ? 'font-bold' : ''}`}
                      aria-current={current ? 'step' : undefined}
                      onClick={() => {
                        onJump(s);
                        setOpen(false);
                      }}
                    >
                      {STEP_LABELS[s]}
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
          <Button
            variant="secondary"
            onClick={() => {
              onRestart();
              setOpen(false);
            }}
          >
            Restart demo
          </Button>
        </nav>
      )}
    </div>
  );
}
