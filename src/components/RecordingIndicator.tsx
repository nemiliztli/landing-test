export type RecordingIndicatorProps = { you: boolean; them: boolean };

export function RecordingIndicator({ you, them }: RecordingIndicatorProps) {
  if (!(you && them)) return null;
  return (
    <p className="inline-flex items-center gap-2 text-small font-bold">
      <span aria-hidden className="size-3 rounded-full bg-orange" />
      Recording
      <span className="font-normal italic text-fg-muted">· you both agreed</span>
    </p>
  );
}
