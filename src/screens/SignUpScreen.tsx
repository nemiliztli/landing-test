import { useRef, useState, type FormEvent } from 'react';
import { Button } from '../components/Button';
import { Note } from '../components/Note';
import { Switch } from '../components/Switch';
import { TextField } from '../components/TextField';
import { focusOnMount } from '../lib/focus';

export type SignUpScreenProps = {
  initialEmail: string;
  initialConsent: boolean;
  onSubmit: (email: string, recordingConsent: boolean) => void;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SignUpScreen({ initialEmail, initialConsent, onSubmit }: SignUpScreenProps) {
  const [email, setEmail] = useState(initialEmail);
  const [consent, setConsent] = useState(initialConsent);
  const [error, setError] = useState<string | undefined>();
  const inputRef = useRef<HTMLInputElement>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const problem = !trimmed
      ? 'Enter your email address.'
      : !EMAIL_RE.test(trimmed)
        ? 'Enter an email address like name@example.com.'
        : undefined;
    if (problem) {
      setError(problem);
      inputRef.current?.focus();
      return;
    }
    onSubmit(trimmed, consent);
  };

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-5 py-10 lg:py-16">
      <h1 tabIndex={-1} ref={focusOnMount} className="text-title">
        Join Nemili
      </h1>
      <p>It’s free to join and to share your story.</p>
      <form noValidate onSubmit={submit} className="flex flex-col gap-8">
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          hint="We use it only to tell you about your match."
          value={email}
          error={error}
          inputRef={inputRef}
          onChange={(v) => {
            setEmail(v);
            setError(undefined);
          }}
        />
        <Note tone="info" title="Your privacy">
          <ul className="list-disc pl-5">
            <li>Your story is used only to find your match. It’s never shown in full to anyone.</li>
            <li>Nothing about you is revealed until you and your match both say yes.</li>
          </ul>
        </Note>
        <h2 className="text-section">Call recording</h2>
        <Switch
          label="Allow call recording"
          description="Calls are recorded only if both people agree. You can change this anytime."
          checked={consent}
          onChange={setConsent}
        />
        <Button type="submit" fullWidth>
          Sign up
        </Button>
      </form>
    </div>
  );
}
