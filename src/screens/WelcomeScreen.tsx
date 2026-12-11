import { Button } from '../components/Button';
import { focusOnMount } from '../lib/focus';

export type WelcomeScreenProps = { onJoin: () => void };

const STEPS = ['Tell us where you want to go', 'Add your CV', 'We find your connection', 'Meet when you both accept'];

export function WelcomeScreen({ onJoin }: WelcomeScreenProps) {
  return (
    <div className="flex flex-1 flex-col lg:grid lg:grid-cols-12">
      <section className="surface-dark @container overflow-clip px-5 pt-10 lg:col-span-7 lg:flex lg:flex-col lg:justify-between lg:px-12 lg:pt-16">
        <div>
          <h1 tabIndex={-1} ref={focusOnMount} className="text-display max-w-[14ch]">
            Find the people who’ve lived your next chapter.
          </h1>
          <p className="mt-4 max-w-prose">
            Nemili connects you with someone who started where you are and got where you want to be.
          </p>
          <p className="mt-2 text-small italic text-fg-muted">Matched on your story, not your title.</p>
          <Button variant="highlight" className="mt-8" onClick={onJoin}>
            Join Nemili
          </Button>
        </div>
        <span aria-hidden="true" className="wordmark mt-10">
          Nemili
        </span>
      </section>
      <section className="px-5 py-10 lg:col-span-5 lg:flex lg:flex-col lg:justify-center lg:px-12">
        <h2 className="text-caption font-bold uppercase tracking-wide text-cobalt">How it works</h2>
        <ol className="mt-4 flex flex-col">
          {STEPS.map((s, i) => (
            <li key={s} className="flex items-baseline gap-4 border-t border-ink py-4 last:border-b">
              <span className="text-caption italic">{String(i + 1).padStart(2, '0')}</span>
              <span className="text-section">{s}</span>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-small italic text-fg-muted">Free to join. Your full story stays private.</p>
      </section>
    </div>
  );
}
