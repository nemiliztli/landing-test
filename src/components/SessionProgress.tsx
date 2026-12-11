import { Pebble } from './Pebble';

export type SessionProgressProps = { titles: string[]; current: number }; // current === titles.length → all done

export function SessionProgress({ titles, current }: SessionProgressProps) {
  const n = titles.length;
  return (
    <div>
      <p className="text-small font-bold">
        {current < n ? `Session ${current + 1} of ${n}: ${titles[current]}` : `All ${n} sessions done`}
      </p>
      <ol aria-label="Sessions" className="mt-3 flex gap-5">
        {titles.map((title, i) => {
          const done = i < current;
          return (
            <li key={title} aria-current={i === current ? 'step' : undefined} className="flex flex-col items-center gap-1">
              <Pebble
                shape={i % 2 ? 'b' : 'a'}
                size={36}
                variant={done ? 'solid' : 'outline'}
                tone={done || i === current ? 'forest' : 'ink'}
              />
              <span className="text-caption italic">
                <span className="sr-only">
                  Session {i + 1}, {title}:{' '}
                </span>
                {done ? 'Done' : i === current ? 'Now' : 'Next'}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
