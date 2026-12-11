import type { ReactNode } from 'react';
import { Pebble } from './Pebble';

export type ChatMessageProps = { from: 'nemili' | 'you'; thinking?: boolean; children?: ReactNode };

const DOTS = [
  { tone: 'forest', delay: '0ms' },
  { tone: 'cobalt', delay: '200ms' },
  { tone: 'ochre', delay: '400ms' },
] as const;

export function ChatMessage({ from, thinking, children }: ChatMessageProps) {
  const nemili = from === 'nemili';
  return (
    <li className={`flex max-w-[85%] flex-col gap-1 motion-safe:animate-rise ${nemili ? 'self-start' : 'self-end'}`}>
      <p className="text-caption italic text-fg-muted">{nemili ? 'Nemili · AI' : 'You'}</p>
      {nemili ? (
        <div className="border-l-4 border-forest pl-4 text-body">
          {thinking ? (
            <>
              <span aria-hidden className="inline-flex gap-2">
                {DOTS.map((d) => (
                  // Pebble has no style prop, so the animated wrapper carries the delay.
                  <span key={d.tone} className="inline-flex motion-safe:animate-breathe" style={{ animationDelay: d.delay }}>
                    <Pebble size={10} tone={d.tone} />
                  </span>
                ))}
              </span>
              <span className="sr-only">Nemili is thinking</span>
            </>
          ) : (
            children
          )}
        </div>
      ) : (
        <div className="rounded-lg bg-deep px-4 py-3 text-body text-ink">{children}</div>
      )}
    </li>
  );
}
