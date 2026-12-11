import type { ReactNode } from 'react';

export type Tone = 'forest' | 'cobalt' | 'ink' | 'orange' | 'ochre' | 'warm';

export type PebbleProps = {
  shape?: 'a' | 'b';
  variant?: 'solid' | 'outline';
  tone?: Tone;
  size?: number; // width in px; height follows aspect 6/5
  label?: string; // given → role="img" aria-label; absent → aria-hidden
  children?: ReactNode; // solid only: initials, or later an <img className="size-full object-cover" alt="">
  className?: string; // layout and motion only
};

const SHAPES = {
  'solid-a': 'pebble-solid-a',
  'solid-b': 'pebble-solid-b',
  'outline-a': 'pebble-outline-a',
  'outline-b': 'pebble-outline-b',
};

const TONES: Record<Tone, string> = {
  forest: 'bg-forest text-warm',
  cobalt: 'bg-cobalt text-warm',
  ink: 'bg-ink text-warm',
  orange: 'bg-orange text-ink',
  ochre: 'bg-ochre text-ink',
  warm: 'bg-warm text-ink',
};

export function Pebble({ shape = 'a', variant = 'solid', tone = 'forest', size = 48, label, children, className }: PebbleProps) {
  return (
    <span
      className={`inline-grid shrink-0 place-items-center overflow-hidden font-bold ${SHAPES[`${variant}-${shape}`]} ${TONES[tone]} ${className ?? ''}`}
      style={{ width: size, fontSize: Math.round(size * 0.4) }}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {children}
    </span>
  );
}
