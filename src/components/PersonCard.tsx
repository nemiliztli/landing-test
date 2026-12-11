import { useId } from 'react';
import { Pebble, type Tone } from './Pebble';

export type PersonCardProps = {
  name: string;
  initials: string;
  tone: Tone;
  grewUp: string;
  more: string;
  avatarLabel: string;
  note?: string;
};

export function PersonCard({ name, initials, tone, grewUp, more, avatarLabel, note }: PersonCardProps) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="flex items-start gap-4">
      <Pebble size={72} tone={tone} label={avatarLabel}>
        {initials}
      </Pebble>
      <div>
        <h2 id={id} className="text-section">
          {name}
        </h2>
        <p className="text-small italic text-fg-muted">{grewUp}</p>
        <p className="mt-2 max-w-prose">{more}</p>
        {note && <p className="mt-2 text-caption italic text-fg-muted">{note}</p>}
      </div>
    </section>
  );
}
