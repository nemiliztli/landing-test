import { Pebble } from './Pebble';

export type ConnectionStatus = 'pending' | 'waiting' | 'connected';
export type StatusIndicatorProps = { status: ConnectionStatus };

const COPY: Record<ConnectionStatus, string> = {
  pending: 'Waiting for your answer',
  waiting: 'You said yes. Waiting for them',
  connected: 'You both said yes',
};

export function StatusIndicator({ status }: StatusIndicatorProps) {
  return (
    <p role="status" className="inline-flex items-center gap-2 text-small font-bold">
      <Pebble shape="a" size={16} variant={status === 'pending' ? 'outline' : 'solid'} tone={status === 'pending' ? 'ink' : 'forest'} />
      <Pebble shape="b" size={16} variant={status === 'connected' ? 'solid' : 'outline'} tone={status === 'connected' ? 'cobalt' : 'ink'} />
      {COPY[status]}
    </p>
  );
}
