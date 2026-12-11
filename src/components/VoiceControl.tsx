import { Button } from './Button';
import { Pebble } from './Pebble';

export type VoiceState = 'idle' | 'listening' | 'processing' | 'speaking';
export type VoiceControlProps = { state: VoiceState; onToggle: () => void };

const STATUS: Record<VoiceState, string> = {
  idle: 'Press Start speaking when you’re ready.',
  listening: 'Listening…',
  processing: 'Nemili is thinking…',
  speaking: 'Nemili is speaking. Her words are also written above.',
};

export function VoiceControl({ state, onToggle }: VoiceControlProps) {
  const moving = state === 'listening' || state === 'speaking';
  const motion = moving ? 'motion-safe:animate-breathe' : '';
  const delay = (ms: number) => ({ animationDelay: `${ms}ms` });
  return (
    <div className="flex flex-col items-center gap-4 py-4">
      <div aria-hidden className={`flex h-20 items-end gap-3 ${state === 'processing' ? 'opacity-60' : ''}`}>
        <span className={`inline-flex ${motion}`} style={delay(0)}>
          <Pebble shape="a" tone="forest" size={48} />
        </span>
        <span className={`inline-flex ${motion}`} style={delay(200)}>
          <Pebble shape="b" variant="outline" tone="cobalt" size={40} />
        </span>
        <span className={`inline-flex ${motion}`} style={delay(400)}>
          <Pebble shape="b" tone="ink" size={32} />
        </span>
      </div>
      <Button disabled={state === 'processing' || state === 'speaking'} onClick={onToggle}>
        {state === 'listening' ? 'Stop speaking' : 'Start speaking'}
      </Button>
      <p role="status" className="text-small italic text-fg-muted">
        {STATUS[state]}
      </p>
      <p className="text-caption italic text-fg-muted">Demo: your microphone is not used and nothing is recorded.</p>
    </div>
  );
}
