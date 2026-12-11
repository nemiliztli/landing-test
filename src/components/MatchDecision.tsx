import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { focusOnMount } from '../lib/focus';
import { Button } from './Button';

export type DeclineReason = 'timing' | 'fit' | 'other';
export type MatchDecisionProps = { onAccept: () => void; onDecline: (reason?: DeclineReason) => void };

const REASONS: { value: DeclineReason; label: string }[] = [
  { value: 'timing', label: 'The timing isn’t right' },
  { value: 'fit', label: 'I don’t think we’re a good fit' },
  { value: 'other', label: 'Something else' },
];

export function MatchDecision({ onAccept, onDecline }: MatchDecisionProps) {
  const [mode, setMode] = useState<'ask' | 'declining'>('ask');
  const [reason, setReason] = useState<DeclineReason | undefined>();
  const name = useId();
  const declineRef = useRef<HTMLButtonElement>(null);
  const wasDeclining = useRef(false);

  // "Go back" returns focus to the button that opened the panel.
  useEffect(() => {
    if (mode === 'ask' && wasDeclining.current) declineRef.current?.focus();
    wasDeclining.current = mode === 'declining';
  }, [mode]);

  if (mode === 'ask') {
    return (
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button onClick={onAccept}>I’d like to meet</Button>
        <Button ref={declineRef} variant="secondary" onClick={() => setMode('declining')}>
          Not this time
        </Button>
      </div>
    );
  }

  const submit = (e: FormEvent) => {
    e.preventDefault();
    onDecline(reason);
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <h2 tabIndex={-1} ref={focusOnMount} className="text-section">
        Not this time
      </h2>
      <p>That’s okay. Can you tell us why? It’s optional, and they won’t see your answer.</p>
      <fieldset>
        <legend className="text-small font-bold">Why not this time? (optional)</legend>
        {REASONS.map((r) => (
          <label key={r.value} className="flex min-h-11 items-center gap-3">
            <input
              type="radio"
              name={name}
              value={r.value}
              checked={reason === r.value}
              onChange={() => setReason(r.value)}
              className="size-5 accent-forest"
            />
            {r.label}
          </label>
        ))}
      </fieldset>
      <div className="flex gap-3">
        <Button type="submit">Continue</Button>
        <Button variant="quiet" onClick={() => setMode('ask')}>
          Go back
        </Button>
      </div>
    </form>
  );
}
