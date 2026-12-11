import { useId } from 'react';
import type { MatchReasons } from '../data/mock';
import { Pebble } from './Pebble';

export type MatchCardProps = { extract: string; reasons: MatchReasons };

const DIMENSIONS = [
  { key: 'started', label: 'Where you started', tone: 'forest' },
  { key: 'values', label: 'What you value', tone: 'cobalt' },
  { key: 'context', label: 'The context you’re in', tone: 'ochre' },
] as const;

export function MatchCard({ extract, reasons }: MatchCardProps) {
  const storyId = useId();
  return (
    <article aria-labelledby={storyId} className="flex flex-col gap-6 border-t border-ink pt-6">
      <p className="text-caption italic text-fg-muted">Anonymous for now: no name, photo or company.</p>
      <section>
        <h2 id={storyId} className="text-section">
          Their story, in short
        </h2>
        <blockquote className="mt-3 border-l-4 border-cobalt bg-paper px-4 py-3 text-body">“{extract}”</blockquote>
      </section>
      <section>
        <h2 className="text-section">Why you might meet</h2>
        <dl className="mt-3 flex flex-col gap-4">
          {DIMENSIONS.map((d) => (
            <div key={d.key}>
              <dt className="flex items-center gap-2 text-card">
                <Pebble size={14} tone={d.tone} />
                {d.label}
              </dt>
              <dd className="mt-1 max-w-prose">{reasons[d.key]}</dd>
            </div>
          ))}
        </dl>
      </section>
    </article>
  );
}
