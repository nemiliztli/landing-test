import { useId } from 'react';
import { Button } from '../components/Button';
import { SEEKER } from '../data/mock';
import { focusOnMount } from '../lib/focus';

export type SummaryScreenProps = { recentUpdate?: string; onTalkAgain: () => void; onFind: () => void };

const PRIVATE_ITEMS = [
  { title: 'Where you’re starting from', key: 'start' },
  { title: 'Where you want to go', key: 'goal' },
  { title: 'What you value', key: 'values' },
  { title: 'Who you’d like to meet', key: 'meet' },
] as const;

export function SummaryScreen({ recentUpdate, onTalkAgain, onFind }: SummaryScreenProps) {
  const privateId = useId();
  const sharedId = useId();
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-5 py-10 lg:py-16">
      <h1 tabIndex={-1} ref={focusOnMount} className="text-title">
        Your story
      </h1>
      <p>
        This is what Nemili understood from your conversations and your CV. Is something missing or wrong? Talk to
        Nemili again.
      </p>
      <section aria-labelledby={privateId} className="rounded-md bg-deep px-5 py-6 text-ink">
        <p className="text-caption italic">Private</p>
        <h2 id={privateId} className="text-section">
          Only you see this
        </h2>
        {PRIVATE_ITEMS.map((item) => (
          <div key={item.key}>
            <h3 className="text-card mt-5">{item.title}</h3>
            <p>{SEEKER.story[item.key]}</p>
          </div>
        ))}
        {recentUpdate && (
          <div>
            <h3 className="text-card mt-5">Recently added</h3>
            <p>{recentUpdate}</p>
          </div>
        )}
      </section>
      <section aria-labelledby={sharedId}>
        <p className="text-caption italic text-fg-muted">Shared without your name</p>
        <h2 id={sharedId} className="text-section">
          What a match would see
        </h2>
        <p>
          A possible match sees only this short extract. They don’t see your name, photo or company until you both say
          yes.
        </p>
        <blockquote className="mt-3 border-l-4 border-cobalt bg-paper px-4 py-3">“{SEEKER.extract}”</blockquote>
      </section>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button variant="secondary" onClick={onTalkAgain}>
          Talk to Nemili again
        </Button>
        <Button onClick={onFind}>Find my connection</Button>
      </div>
    </div>
  );
}
