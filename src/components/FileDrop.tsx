import { useId, useState, type DragEvent } from 'react';
import { buttonClasses } from './buttonStyles';
import { Pebble } from './Pebble';

export type FileDropProps = { onFile: (file: File) => void; accept?: string };

export function FileDrop({ onFile, accept = '.pdf,.doc,.docx' }: FileDropProps) {
  const id = useId();
  const [over, setOver] = useState(false);
  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setOver(false);
    const f = e.dataTransfer.files[0];
    if (f) onFile(f);
  };
  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={onDrop}
      className={`flex flex-col items-center gap-3 rounded-md border-2 border-dashed px-5 py-10 text-center ${over ? 'border-forest bg-forest-tint' : 'border-edge bg-paper'}`}
    >
      <Pebble shape="b" variant="outline" tone="forest" size={48} />
      <p className="text-card">Drag your CV here</p>
      <p className="text-small text-fg-muted">or</p>
      <input
        id={id}
        type="file"
        accept={accept}
        className="peer sr-only"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onFile(f);
        }}
      />
      <label
        htmlFor={id}
        className={`${buttonClasses('secondary')} peer-focus-visible:outline-3 peer-focus-visible:outline-focus peer-focus-visible:outline-offset-2`}
      >
        Choose a file
      </label>
      <p className="text-caption italic text-fg-muted">PDF or Word file.</p>
    </div>
  );
}
