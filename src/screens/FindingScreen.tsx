import { Button } from '../components/Button';
import { Note } from '../components/Note';
import { Pebble } from '../components/Pebble';
import { focusOnMount } from '../lib/focus';

export type FindingScreenProps = { afterDecline: boolean; onSimulateMatch: () => void };

export function FindingScreen({ afterDecline, onSimulateMatch }: FindingScreenProps) {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-5 py-10 lg:py-16">
      <h1 tabIndex={-1} ref={focusOnMount} className="text-title">
        Finding your connection
      </h1>
      {afterDecline && (
        <Note tone="success">Thanks for telling us. We’ll look for someone else who fits your path.</Note>
      )}
      <p>
        We’re looking for someone who started where you are and got where you want to be. Good matches take a little
        time.
      </p>
      <div aria-hidden="true" className="grid w-40 grid-cols-2 gap-3 self-center">
        <Pebble shape="a" tone="forest" size={64} className="motion-safe:animate-breathe" />
        <Pebble shape="b" variant="outline" tone="ink" size={64} />
        <Pebble shape="a" variant="outline" tone="cobalt" size={64} />
        <Pebble shape="b" tone="ochre" size={64} />
      </div>
      <p className="self-center text-small italic">Nobody rolls alone.</p>
      <p role="status" className="text-small text-fg-muted">
        Still looking. We’ll email you when we find someone.
      </p>
      <Button variant="demo" className="self-start" onClick={onSimulateMatch}>
        Simulate a match
      </Button>
    </div>
  );
}
