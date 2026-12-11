import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { CvSummaryData } from '../data/mock';
import { Button } from './Button';
import { TextField } from './TextField';

export type CvSummaryProps = { value: CvSummaryData; onChange: (value: CvSummaryData) => void };

const GROUPS = [
  { key: 'roles', title: 'Roles', field: 'Role' },
  { key: 'education', title: 'Education', field: 'Education' },
  { key: 'places', title: 'Places you’ve lived', field: 'Place' },
] as const;

export function CvSummary({ value, onChange }: CvSummaryProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const firstRef = useRef<HTMLInputElement>(null);
  const editButtonRef = useRef<HTMLButtonElement>(null);
  const wasEditing = useRef(false);

  // Move focus with the mode. Focusing is not setState, so it is lint-safe.
  useEffect(() => {
    if (editing) firstRef.current?.focus();
    else if (wasEditing.current) editButtonRef.current?.focus();
    wasEditing.current = editing;
  }, [editing]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    onChange(draft);
    setEditing(false);
  };

  if (editing) {
    return (
      <form onSubmit={submit} className="flex flex-col gap-6">
        {GROUPS.map((g) => (
          <div key={g.key} className="flex flex-col gap-3">
            <h3 className="text-card">{g.title}</h3>
            {draft[g.key].map((item, i) => (
              <TextField
                key={i}
                label={`${g.field} ${i + 1}`}
                value={item}
                inputRef={g.key === 'roles' && i === 0 ? firstRef : undefined}
                onChange={(text) =>
                  setDraft({ ...draft, [g.key]: draft[g.key].map((x, j) => (j === i ? text : x)) })
                }
              />
            ))}
          </div>
        ))}
        <div className="flex gap-3">
          <Button type="submit" variant="secondary">
            Save changes
          </Button>
          <Button
            variant="quiet"
            onClick={() => {
              setDraft(value);
              setEditing(false);
            }}
          >
            Cancel
          </Button>
        </div>
      </form>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {GROUPS.map((g) => (
        <div key={g.key}>
          <h3 className="text-card">{g.title}</h3>
          <ul className="mt-2 flex flex-col gap-1">
            {value[g.key].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
      <Button
        ref={editButtonRef}
        variant="secondary"
        className="self-start"
        onClick={() => {
          setDraft(value);
          setEditing(true);
        }}
      >
        Correct something
      </Button>
    </div>
  );
}
