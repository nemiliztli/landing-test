import { useId, useState, type FormEvent } from 'react';
import { Button } from '../components/Button';
import { Note } from '../components/Note';
import { PersonCard } from '../components/PersonCard';
import { Pebble } from '../components/Pebble';
import { StatusIndicator } from '../components/StatusIndicator';
import { MEETING_TIMES, SEEKER, type Match } from '../data/mock';
import { focusOnMount } from '../lib/focus';

export type BothYesScreenProps = { match: Match; onNext: (mode: 'app' | 'person') => void };

const MODES = [
  { value: 'app', label: 'In the app (video call)' },
  { value: 'person', label: 'In person' },
] as const;

export function BothYesScreen({ match, onNext }: BothYesScreenProps) {
  const [mode, setMode] = useState<'app' | 'person'>('app');
  const [time, setTime] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const modeName = useId();
  const timeName = useId();
  const timeHintId = useId();
  const pickId = useId();

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (time) setConfirmed(true);
  };

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-5 py-10 lg:py-16">
      <div aria-hidden="true" className="flex justify-center gap-1">
        <Pebble shape="a" tone="forest" size={72} className="motion-safe:animate-meet-left" />
        <Pebble shape="b" tone="cobalt" size={72} className="motion-safe:animate-meet-right" />
      </div>
      <h1 tabIndex={-1} ref={focusOnMount} className="text-title">
        You both said yes
      </h1>
      <StatusIndicator status="connected" />
      <p>Now you can see who they are, and a little more of their story.</p>
      <PersonCard
        name={`${match.name}, ${match.age}`}
        initials={match.initials}
        tone={match.tone}
        grewUp={match.grewUp}
        more={match.more}
        avatarLabel={`Photo placeholder for ${match.name}`}
      />
      <PersonCard
        name="You (Lucía)"
        initials={SEEKER.initials}
        tone={SEEKER.tone}
        grewUp={SEEKER.grewUp}
        more={SEEKER.more}
        avatarLabel="Photo placeholder for you"
        note={`${match.name} can now see this about you.`}
      />
      {confirmed ? (
        <div className="flex flex-col items-start gap-4">
          <h2 tabIndex={-1} ref={focusOnMount} className="text-section">
            It’s confirmed
          </h2>
          <Note tone="success">
            {time}, {mode === 'app' ? 'in the app' : 'in person'}. We’ll send you both a reminder.
          </Note>
          <Button variant="demo" onClick={() => onNext(mode)}>
            {mode === 'app' ? 'Skip to the call' : 'Skip to after the conversation'}
          </Button>
        </div>
      ) : (
        <form onSubmit={submit} className="flex flex-col gap-8">
          <fieldset>
            <legend className="text-section">How would you like to meet?</legend>
            {MODES.map((m) => (
              <label key={m.value} className="flex min-h-11 items-center gap-3">
                <input
                  type="radio"
                  name={modeName}
                  checked={mode === m.value}
                  onChange={() => setMode(m.value)}
                  className="size-5 accent-forest"
                />
                {m.label}
              </label>
            ))}
          </fieldset>
          <fieldset aria-describedby={timeHintId}>
            <legend className="text-section">Pick a time</legend>
            <p id={timeHintId} className="text-small text-fg-muted">
              Nemili found times that work for you both. Times are in your time zone.
            </p>
            {MEETING_TIMES.map((t) => (
              <label key={t} className="flex min-h-11 items-center gap-3">
                <input
                  type="radio"
                  name={timeName}
                  checked={time === t}
                  onChange={() => setTime(t)}
                  className="size-5 accent-forest"
                />
                {t}
              </label>
            ))}
          </fieldset>
          <div>
            <h2 className="text-section">Your intro</h2>
            <p className="mb-3 text-caption italic text-fg-muted">
              Written by Nemili’s AI. We’ll send it to you both, so nobody has to write the first message.
            </p>
            <blockquote className="border-l-4 border-forest bg-paper px-4 py-3">{match.intro}</blockquote>
          </div>
          <div className="flex flex-col items-start gap-2">
            <Button type="submit" disabled={!time} aria-describedby={time ? undefined : pickId}>
              Confirm
            </Button>
            {!time && (
              <p id={pickId} className="text-small italic">
                Pick a time to continue.
              </p>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
