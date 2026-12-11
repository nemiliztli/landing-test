import { useState } from 'react';
import { Button } from '../components/Button';
import { Pebble } from '../components/Pebble';
import { TextField } from '../components/TextField';
import { focusOnMount } from '../lib/focus';

export type AfterScreenProps = { onSeeGuide: () => void };

export function AfterScreen({ onSeeGuide }: AfterScreenProps) {
  const [useful, setUseful] = useState('');
  const [next, setNext] = useState('');
  const [saved, setSaved] = useState(false);
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-5 py-10 lg:py-16">
      <h1 tabIndex={-1} ref={focusOnMount} className="text-title">
        How was your conversation?
      </h1>
      <p>Take a moment to think about it. Only you see your answers.</p>
      <TextField multiline label="What was useful?" value={useful} onChange={setUseful} />
      <TextField multiline label="What would you like to do next?" value={next} onChange={setNext} />
      <Button className="self-start" onClick={() => setSaved(true)}>
        Save my reflection
      </Button>
      <p role="status" className="text-small font-bold">
        {saved ? 'Saved. Only you see this.' : ''}
      </p>
      <hr className="border-line" />
      <div aria-hidden="true" className="relative isolate self-start py-10">
        <Pebble shape="a" variant="outline" tone="ochre" size={240} className="absolute -left-5 -top-4 -z-10" />
        <div className="relative inline-flex flex-col items-end text-display uppercase">
          <span>
            NET<span className="line-through decoration-orange decoration-[6px]">WORK</span>
          </span>
          <span>WORTH</span>
        </div>
      </div>
      <p className="max-w-prose text-section">
        Someone has done it. You just haven’t met them yet. And one day, that someone could be you.
      </p>
      <Button variant="quiet" className="self-start" onClick={onSeeGuide}>
        See what a guide sees
      </Button>
    </div>
  );
}
