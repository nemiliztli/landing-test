import type { ReactNode } from 'react';

export type NoteProps = {
  tone?: 'neutral' | 'info' | 'success' | 'attention';
  title?: string;
  titleLevel?: 2 | 3;
  live?: boolean;
  children: ReactNode;
};

const TONES = {
  neutral: 'border-line-strong bg-deep',
  info: 'border-cobalt bg-cobalt-tint',
  success: 'border-forest bg-forest-tint',
  attention: 'border-orange bg-orange-tint',
};

export function Note({ tone = 'neutral', title, titleLevel = 2, live, children }: NoteProps) {
  const Heading = titleLevel === 2 ? 'h2' : 'h3';
  return (
    <div role={live ? 'status' : undefined} className={`rounded-md border-l-4 px-4 py-3 text-ink ${TONES[tone]}`}>
      {title && <Heading className="text-card mb-1">{title}</Heading>}
      {children}
    </div>
  );
}
