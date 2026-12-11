import { useEffect, useState } from 'react';
import { Button } from '../components/Button';
import { CvSummary } from '../components/CvSummary';
import { FileDrop } from '../components/FileDrop';
import { Note } from '../components/Note';
import type { CvSummaryData } from '../data/mock';
import { focusOnMount, useFocusAfterMount } from '../lib/focus';

export type CvScreenProps = {
  cv: CvSummaryData | null;
  onParsed: () => void;
  onChange: (cv: CvSummaryData) => void;
  onContinue: () => void;
};

const PARSE_DELAY_MS = 800;

export function CvScreen({ cv, onParsed, onChange, onContinue }: CvScreenProps) {
  const focusPanel = useFocusAfterMount();
  const [reading, setReading] = useState<string | null>(null);

  useEffect(() => {
    if (!reading) return;
    const t = setTimeout(() => {
      onParsed();
      setReading(null);
    }, PARSE_DELAY_MS);
    return () => clearTimeout(t);
  }, [reading, onParsed]);

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-5 py-10 lg:py-16">
      <h1 tabIndex={-1} ref={focusOnMount} className="text-title">
        Add your CV
      </h1>
      <p>Nemili reads the facts from it, so you don’t have to type them again.</p>
      {!cv && (
        <>
          <FileDrop onFile={(file) => setReading(file.name)} />
          <p className="text-caption italic text-fg-muted">
            Demo: your file is not read or uploaded. You will see a sample summary.
          </p>
          <p role="status" className="text-small italic">
            {reading ? `Reading ${reading}…` : ''}
          </p>
        </>
      )}
      {cv && (
        <>
          <h2 tabIndex={-1} ref={focusPanel} className="text-section">
            What we found
          </h2>
          <p>Check it and correct anything that’s wrong.</p>
          <CvSummary value={cv} onChange={onChange} />
        </>
      )}
      <Note tone="info">You can update your profile anytime by talking to Nemili again.</Note>
      {cv && (
        <Button className="self-start" onClick={onContinue}>
          Continue
        </Button>
      )}
    </div>
  );
}
