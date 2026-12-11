import { Fragment, useEffect, useReducer } from 'react';
import { AppShell } from './components/AppShell';
import { DemoMenu } from './components/DemoMenu';
import { MATCHES, MOCK_CV } from './data/mock';
import { AfterScreen } from './screens/AfterScreen';
import { BothYesScreen } from './screens/BothYesScreen';
import { CallScreen } from './screens/CallScreen';
import { CvScreen } from './screens/CvScreen';
import { FindingScreen } from './screens/FindingScreen';
import { GuideScreen } from './screens/GuideScreen';
import { MatchScreen } from './screens/MatchScreen';
import { SignUpScreen } from './screens/SignUpScreen';
import { StoryScreen } from './screens/StoryScreen';
import { SummaryScreen } from './screens/SummaryScreen';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { INITIAL_STATE, UPDATE_INDEX, reducer, type AppState } from './state';

export default function App({ initialState }: { initialState?: Partial<AppState> }) {
  const [state, dispatch] = useReducer(reducer, { ...INITIAL_STATE, ...initialState });
  const match = MATCHES[state.matchIndex];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [state.step, state.persona, state.visit]);

  let screen;
  if (state.persona === 'guide') {
    screen = (
      <GuideScreen
        status={state.guide}
        onStatus={(status) => dispatch({ type: 'guide', status })}
        onSeeSeekerSide={() => dispatch({ type: 'seeSeekerSide' })}
      />
    );
  } else {
    switch (state.step) {
      case 'welcome':
        screen = <WelcomeScreen onJoin={() => dispatch({ type: 'go', step: 'signup' })} />;
        break;
      case 'signup':
        screen = (
          <SignUpScreen
            initialEmail={state.email}
            initialConsent={state.recordingConsent}
            onSubmit={(email, recordingConsent) => dispatch({ type: 'signUp', email, recordingConsent })}
          />
        );
        break;
      case 'story':
        screen = (
          <StoryScreen
            answers={state.answers}
            updating={state.updating}
            onAnswer={(session, text) => dispatch({ type: 'answer', session, text })}
            onAllDone={() => dispatch({ type: 'go', step: 'cv' })}
            onUpdateDone={() => dispatch({ type: 'finishUpdate' })}
          />
        );
        break;
      case 'cv':
        screen = (
          <CvScreen
            cv={state.cv}
            onParsed={() => dispatch({ type: 'cvParsed', cv: MOCK_CV })}
            onChange={(cv) => dispatch({ type: 'cvChanged', cv })}
            onContinue={() => dispatch({ type: 'go', step: 'summary' })}
          />
        );
        break;
      case 'summary':
        screen = (
          <SummaryScreen
            recentUpdate={state.answers[UPDATE_INDEX].at(-1)}
            onTalkAgain={() => dispatch({ type: 'startUpdate' })}
            onFind={() => dispatch({ type: 'go', step: 'finding' })}
          />
        );
        break;
      case 'finding':
        screen = (
          <FindingScreen afterDecline={state.declinedOnce} onSimulateMatch={() => dispatch({ type: 'matchFound' })} />
        );
        break;
      case 'match':
        screen = (
          <MatchScreen
            match={match}
            onBothYes={() => dispatch({ type: 'bothYes' })}
            onDecline={() => dispatch({ type: 'decline' })}
          />
        );
        break;
      case 'both-yes':
        screen = (
          <BothYesScreen match={match} onNext={(m) => dispatch({ type: 'go', step: m === 'app' ? 'call' : 'after' })} />
        );
        break;
      case 'call':
        screen = (
          <CallScreen
            match={match}
            youConsent={state.recordingConsent}
            themConsent={state.theirRecordingConsent}
            onYouConsent={(value) => dispatch({ type: 'setRecording', value })}
            onThemConsent={(value) => dispatch({ type: 'setTheirRecording', value })}
            onLeave={() => dispatch({ type: 'go', step: 'after' })}
          />
        );
        break;
      case 'after':
        screen = <AfterScreen onSeeGuide={() => dispatch({ type: 'persona', persona: 'guide' })} />;
        break;
    }
  }

  return (
    <AppShell
      dark={state.persona === 'seeker' && state.step === 'welcome'}
      demoMenu={
        <DemoMenu
          persona={state.persona}
          step={state.step}
          onJump={(step) => dispatch({ type: 'go', step })}
          onPersona={(persona) => dispatch({ type: 'persona', persona })}
          onRestart={() => dispatch({ type: 'restart' })}
        />
      }
    >
      <Fragment key={`${state.persona}:${state.step}:${state.matchIndex}:${state.visit}`}>{screen}</Fragment>
    </AppShell>
  );
}
