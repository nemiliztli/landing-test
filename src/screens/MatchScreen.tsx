import { useState } from 'react';
import { Button } from '../components/Button';
import { MatchCard } from '../components/MatchCard';
import { MatchDecision, type DeclineReason } from '../components/MatchDecision';
import { Note } from '../components/Note';
import { StatusIndicator } from '../components/StatusIndicator';
import type { Match } from '../data/mock';
import { focusOnMount } from '../lib/focus';

export type MatchScreenProps = {
  match: Match;
  onBothYes: () => void;
  onDecline: (reason?: DeclineReason) => void;
};

export function MatchScreen({ match, onBothYes, onDecline }: MatchScreenProps) {
  const [accepted, setAccepted] = useState(false);
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-5 py-10 lg:py-16">
      <h1 tabIndex={-1} ref={focusOnMount} className="text-title">
        Someone worth talking to
      </h1>
      <p>See why we think you should meet.</p>
      {!accepted && <StatusIndicator status="pending" />}
      <MatchCard extract={match.extract} reasons={match.reasons} />
      <Note tone="attention">This isn’t an introduction yet. Nothing is shared until you both say yes.</Note>
      {accepted ? (
        <div className="flex flex-col items-start gap-4">
          <h2 tabIndex={-1} ref={focusOnMount} className="text-section">
            You said yes
          </h2>
          <StatusIndicator status="waiting" />
          <p>We’ll tell you when they answer. Nothing is shared until you both say yes.</p>
          <Button variant="demo" onClick={onBothYes}>
            Simulate their yes
          </Button>
        </div>
      ) : (
        <MatchDecision onAccept={() => setAccepted(true)} onDecline={onDecline} />
      )}
    </div>
  );
}
