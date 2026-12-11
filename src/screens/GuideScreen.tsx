import { Button } from '../components/Button';
import { MatchCard } from '../components/MatchCard';
import { MatchDecision } from '../components/MatchDecision';
import { Note } from '../components/Note';
import { PersonCard } from '../components/PersonCard';
import { StatusIndicator } from '../components/StatusIndicator';
import { SEEKER } from '../data/mock';
import { focusOnMount, useFocusAfterMount } from '../lib/focus';
import type { GuideStatus } from '../state';

export type GuideScreenProps = {
  status: GuideStatus;
  onStatus: (s: GuideStatus) => void;
  onSeeSeekerSide: () => void;
};

export function GuideScreen({ status, onStatus, onSeeSeekerSide }: GuideScreenProps) {
  const focusPanel = useFocusAfterMount();
  const showCard = status === 'request' || status === 'waiting';
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-5 py-10 lg:py-16">
      <h1 tabIndex={-1} ref={focusOnMount} className="text-title">
        Someone would like your perspective
      </h1>
      <p>They started where you once were. See why we think you should meet.</p>
      {status === 'request' && <StatusIndicator status="pending" />}
      {showCard && <MatchCard extract={SEEKER.extract} reasons={SEEKER.reasonsForGuide} />}
      {status === 'request' && (
        <>
          <Note tone="attention">This isn’t an introduction yet. Nothing is shared until you both say yes.</Note>
          <MatchDecision onAccept={() => onStatus('waiting')} onDecline={() => onStatus('declined')} />
        </>
      )}
      {status === 'waiting' && (
        <div className="flex flex-col items-start gap-4">
          <h2 tabIndex={-1} ref={focusPanel} className="text-section">
            You said yes
          </h2>
          <StatusIndicator status="waiting" />
          <p>We’ll tell you when they answer. Nothing is shared until you both say yes.</p>
          <Button variant="demo" onClick={() => onStatus('connected')}>
            Simulate their yes
          </Button>
        </div>
      )}
      {status === 'connected' && (
        <div className="flex flex-col items-start gap-4">
          <h2 tabIndex={-1} ref={focusPanel} className="text-section">
            You both said yes
          </h2>
          <StatusIndicator status="connected" />
          <PersonCard
            name={`${SEEKER.name}, ${SEEKER.age}`}
            initials={SEEKER.initials}
            tone={SEEKER.tone}
            grewUp={SEEKER.grewUp}
            more={SEEKER.more}
            avatarLabel="Photo placeholder for Lucía"
            note="She can now see your name and a little more of your story."
          />
          <p>Nemili will suggest times that work for you both and write a short intro.</p>
          <Button variant="quiet" onClick={onSeeSeekerSide}>
            See Lucía’s side
          </Button>
        </div>
      )}
      {status === 'declined' && (
        <div className="flex flex-col gap-4">
          <h2 tabIndex={-1} ref={focusPanel} className="text-section">
            Thanks for telling us
          </h2>
          <p>We won’t share your answer. We’ll keep looking for the right person for them.</p>
        </div>
      )}
    </div>
  );
}
