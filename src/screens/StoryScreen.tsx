import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { Button } from '../components/Button';
import { ChatMessage } from '../components/ChatMessage';
import { Logo } from '../components/Logo';
import { Note } from '../components/Note';
import { SessionProgress } from '../components/SessionProgress';
import { TextField } from '../components/TextField';
import { VoiceControl, type VoiceState } from '../components/VoiceControl';
import { REPLY_DELAY_MS, SESSIONS, SPEAKING_MS, UPDATE_SESSION } from '../data/script';
import { focusOnMount, useFocusAfterMount } from '../lib/focus';
import { UPDATE_INDEX, currentSession } from '../state';

export type StoryScreenProps = {
  answers: string[][];
  updating: boolean;
  onAnswer: (session: number, text: string) => void;
  onAllDone: () => void;
  onUpdateDone: () => void;
};

export function StoryScreen({ answers, updating, onAnswer, onAllDone, onUpdateDone }: StoryScreenProps) {
  const focusPanel = useFocusAfterMount();
  const [view, setView] = useState(() => {
    const next = currentSession(answers);
    // At a session boundary, show the finished session's "done" panel (with "Start session N").
    if (next > 0 && next < SESSIONS.length && !answers[next]?.length) return next - 1;
    return Math.min(next, SESSIONS.length - 1);
  });
  const [mode, setMode] = useState<'type' | 'speak'>('type');
  const [draft, setDraft] = useState('');
  const [pending, setPending] = useState(false);
  const [voice, setVoice] = useState<VoiceState>('idle');
  const [paused, setPaused] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const modeName = useId();

  const index = updating ? UPDATE_INDEX : view;
  const session = updating ? UPDATE_SESSION : SESSIONS[view];
  const given = answers[index] ?? [];
  const thinking = pending || voice === 'processing';
  const complete = given.length >= session.replies.length && !thinking;
  const nextSample = session.samples[given.length] ?? '';

  useEffect(() => {
    if (!pending) return;
    const t = setTimeout(() => setPending(false), REPLY_DELAY_MS);
    return () => clearTimeout(t);
  }, [pending]);

  useEffect(() => {
    if (voice !== 'processing' && voice !== 'speaking') return;
    const t = setTimeout(
      () => setVoice(voice === 'processing' ? 'speaking' : 'idle'),
      voice === 'processing' ? REPLY_DELAY_MS : SPEAKING_MS,
    );
    return () => clearTimeout(t);
  }, [voice]);

  const send = (e: FormEvent) => {
    e.preventDefault();
    if (!draft.trim() || thinking) return;
    onAnswer(index, draft.trim());
    setDraft('');
    setPending(true);
    formRef.current?.querySelector('textarea')?.focus();
  };

  const toggleVoice = () => {
    if (voice === 'idle') {
      setVoice('listening');
    } else if (voice === 'listening') {
      onAnswer(index, nextSample);
      setVoice('processing');
    }
  };

  const pause = (
    <Button variant="quiet" onClick={() => setPaused(true)}>
      Pause for now
    </Button>
  );

  let bottom;
  if (paused) {
    bottom = (
      <>
        <Note tone="neutral">Paused. Your answers are saved. Pick up where you left off.</Note>
        <Button ref={focusOnMount} className="self-start" onClick={() => setPaused(false)}>
          Resume
        </Button>
      </>
    );
  } else if (!complete) {
    bottom = (
      <form ref={formRef} onSubmit={send} className="flex flex-col gap-4">
        <fieldset className="flex gap-3">
          <legend className="sr-only">How do you want to answer?</legend>
          {(['type', 'speak'] as const).map((m) => (
            <label key={m} className="relative">
              <input
                type="radio"
                name={modeName}
                checked={mode === m}
                onChange={() => {
                  setMode(m);
                  if (m === 'type') setVoice('idle');
                }}
                className="peer sr-only"
              />
              <span className="inline-flex min-h-11 items-center rounded-sm border-2 border-fg px-4 font-bold peer-checked:bg-fg peer-checked:text-surface peer-focus-visible:outline-3 peer-focus-visible:outline-focus peer-focus-visible:outline-offset-2">
                {m === 'type' ? 'Type' : 'Speak'}
              </span>
            </label>
          ))}
        </fieldset>
        {mode === 'type' ? (
          <>
            <TextField multiline label="Your answer" value={draft} onChange={setDraft} />
            <div className="flex flex-wrap items-center gap-3">
              <Button type="submit" disabled={!draft.trim() || thinking}>
                Send
              </Button>
              <Button variant="demo" disabled={thinking} onClick={() => setDraft(nextSample)}>
                Use a sample answer
              </Button>
              {pause}
            </div>
          </>
        ) : (
          <>
            <VoiceControl state={voice} onToggle={toggleVoice} />
            <div className="self-start">{pause}</div>
          </>
        )}
      </form>
    );
  } else if (updating) {
    bottom = (
      <>
        <h2 tabIndex={-1} ref={focusPanel} className="text-section">
          Thank you
        </h2>
        <p>Your story now includes this.</p>
        <Button className="self-start" onClick={onUpdateDone}>
          Back to your story
        </Button>
      </>
    );
  } else if (view < SESSIONS.length - 1) {
    bottom = (
      <>
        <h2 tabIndex={-1} ref={focusPanel} className="text-section">
          Session {view + 1} done
        </h2>
        <p>Take a break if you like. Your answers are saved.</p>
        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={() => setView(view + 1)}>Start session {view + 2}</Button>
          {pause}
        </div>
      </>
    );
  } else {
    bottom = (
      <>
        <h2 tabIndex={-1} ref={focusPanel} className="text-section">
          All three sessions done
        </h2>
        <p>Thank you. Next, add your CV, so you don’t have to repeat your work history.</p>
        <Button className="self-start" onClick={onAllDone}>
          Next: add your CV
        </Button>
      </>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-5 py-10 lg:py-16">
      <h1 tabIndex={-1} ref={focusOnMount} className="text-title">
        Tell us your story
      </h1>
      <div>
        <p>Not sure what’s next? That’s okay. Let’s start with where you are.</p>
        <p className="text-small text-fg-muted">
          Nemili asks one question at a time. You can pause anytime and pick up where you left off.
        </p>
      </div>
      {updating ? (
        <p className="text-small font-bold">Updating your story</p>
      ) : (
        <SessionProgress titles={SESSIONS.map((s) => s.title)} current={complete ? view + 1 : view} />
      )}
      <div className="flex items-center gap-3 border-y border-line py-3">
        <Logo kind="symbol" width={28} alt="" />
        <p className="text-small">
          You’re talking with Nemili’s AI. It asks questions and listens. It doesn’t give advice.
        </p>
      </div>
      <div role="log" aria-live="polite" aria-label="Conversation with Nemili">
        <ol className="flex flex-col gap-5">
          <ChatMessage from="nemili">{session.opener}</ChatMessage>
          {given.flatMap((text, i) => [
            <ChatMessage key={`a${i}`} from="you">
              {text}
            </ChatMessage>,
            thinking && i === given.length - 1 ? (
              <ChatMessage key={`r${i}`} from="nemili" thinking />
            ) : (
              <ChatMessage key={`r${i}`} from="nemili">
                {session.replies[i]}
              </ChatMessage>
            ),
          ])}
        </ol>
      </div>
      <div className="flex flex-col gap-4">{bottom}</div>
    </div>
  );
}
