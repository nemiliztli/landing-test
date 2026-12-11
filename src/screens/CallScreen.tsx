import { useState } from 'react';
import { Button } from '../components/Button';
import { Pebble } from '../components/Pebble';
import { RecordingIndicator } from '../components/RecordingIndicator';
import { Switch } from '../components/Switch';
import type { Match } from '../data/mock';
import { focusOnMount } from '../lib/focus';

export type CallScreenProps = {
  match: Match;
  youConsent: boolean;
  themConsent: boolean;
  onYouConsent: (v: boolean) => void;
  onThemConsent: (v: boolean) => void;
  onLeave: () => void;
};

export function CallScreen({ match, youConsent, themConsent, onYouConsent, onThemConsent, onLeave }: CallScreenProps) {
  const [muted, setMuted] = useState(false);
  const [cameraOff, setCameraOff] = useState(false);
  const recorded = youConsent && themConsent;
  return (
    <>
      <section className="surface-dark px-5 py-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 tabIndex={-1} ref={focusOnMount} className="text-title">
            Your call with {match.name}
          </h1>
          <RecordingIndicator you={youConsent} them={themConsent} />
        </div>
        <div className="flex flex-col items-center gap-2 py-8">
          <Pebble size={160} tone={match.tone} label={`Photo placeholder for ${match.name}`}>
            {match.initials}
          </Pebble>
          <p className="text-card">{match.name}</p>
        </div>
        <div className="flex items-center gap-3">
          <Pebble size={56} tone="orange" label="Photo placeholder for you">
            L
          </Pebble>
          <p className="text-small">You</p>
        </div>
        <p className="mt-4 text-caption italic text-fg-muted">Demo call. Your camera and microphone are not used, and nothing is actually recorded.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button variant="secondary" aria-pressed={muted} onClick={() => setMuted(!muted)}>
            Mute
          </Button>
          <Button variant="secondary" aria-pressed={cameraOff} onClick={() => setCameraOff(!cameraOff)}>
            Camera off
          </Button>
          <Button onClick={onLeave}>Leave call</Button>
        </div>
      </section>
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-5 py-10 lg:py-16">
        <h2 className="text-section">Call recording</h2>
        <Switch
          label="Allow call recording"
          description="Calls are recorded only if you both agree. You can change this anytime."
          checked={youConsent}
          onChange={onYouConsent}
        />
        <p className="text-small">
          {match.name}: {themConsent ? 'allows recording' : 'doesn’t allow recording'}
        </p>
        <Button variant="demo" className="self-start" onClick={() => onThemConsent(!themConsent)}>
          Simulate {match.name} changing their mind
        </Button>
        <p role="status" className="text-small font-bold">
          {recorded
            ? 'This call is recorded because you both agreed.'
            : 'This call is not recorded. Calls are recorded only if you both agree.'}
        </p>
      </div>
    </>
  );
}
