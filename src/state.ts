import { MATCHES, type CvSummaryData } from './data/mock';
import { SESSIONS, UPDATE_SESSION } from './data/script';

export const STEPS = ['welcome', 'signup', 'story', 'cv', 'summary', 'finding', 'match', 'both-yes', 'call', 'after'] as const;
export type Step = (typeof STEPS)[number];

export const STEP_LABELS: Record<Step, string> = {
  welcome: 'Welcome',
  signup: 'Sign up and consent',
  story: 'Tell us your story',
  cv: 'Add your CV',
  summary: 'Your story',
  finding: 'Finding your connection',
  match: 'Match proposal',
  'both-yes': 'You both said yes',
  call: 'The conversation',
  after: 'After the conversation',
};

export type Persona = 'seeker' | 'guide';
export type GuideStatus = 'request' | 'waiting' | 'connected' | 'declined';
export const UPDATE_INDEX = 3; // answers[3] holds the "Talk to Nemili again" session

export type AppState = {
  persona: Persona;
  step: Step;
  visit: number;                  // bumps on demo jumps/persona/restart so the screen remounts and its h1 takes focus
  email: string;
  recordingConsent: boolean;      // Lucía's own choice; default false
  answers: string[][];            // [session0, session1, session2, update]
  updating: boolean;
  cv: CvSummaryData | null;
  matchIndex: number;
  declinedOnce: boolean;
  theirRecordingConsent: boolean; // current match's choice, from mock, changeable on the call screen
  guide: GuideStatus;
};

export const INITIAL_STATE: AppState = {
  persona: 'seeker',
  step: 'welcome',
  visit: 0,
  email: '',
  recordingConsent: false,
  answers: [[], [], [], []],
  updating: false,
  cv: null,
  matchIndex: 0,
  declinedOnce: false,
  theirRecordingConsent: MATCHES[0].recordingConsent,
  guide: 'request',
};

export type Action =
  | { type: 'go'; step: Step }                                  // forward navigation and demo jumps
  | { type: 'signUp'; email: string; recordingConsent: boolean }
  | { type: 'answer'; session: number; text: string }
  | { type: 'startUpdate' }
  | { type: 'finishUpdate' }
  | { type: 'cvParsed'; cv: CvSummaryData }
  | { type: 'cvChanged'; cv: CvSummaryData }
  | { type: 'matchFound' }
  | { type: 'decline' }                                         // shortcut: the optional reason is not stored (no backend)
  | { type: 'bothYes' }
  | { type: 'setRecording'; value: boolean }
  | { type: 'setTheirRecording'; value: boolean }
  | { type: 'persona'; persona: Persona }
  | { type: 'guide'; status: GuideStatus }
  | { type: 'seeSeekerSide' }
  | { type: 'restart' };

/** Index of the first core session that is not finished; SESSIONS.length when all are. */
export function currentSession(answers: string[][]): number {
  const i = SESSIONS.findIndex((s, idx) => (answers[idx]?.length ?? 0) < s.replies.length);
  return i === -1 ? SESSIONS.length : i;
}

export function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'go':
      return { ...state, persona: 'seeker', step: action.step, updating: false, visit: state.visit + 1 };
    case 'signUp':
      return { ...state, email: action.email, recordingConsent: action.recordingConsent, step: 'story' };
    case 'answer': {
      const script = action.session === UPDATE_INDEX ? UPDATE_SESSION : SESSIONS[action.session];
      const given = state.answers[action.session] ?? [];
      if (!script || given.length >= script.replies.length) return state;
      return { ...state, answers: state.answers.map((a, i) => (i === action.session ? [...a, action.text] : a)) };
    }
    case 'startUpdate':
      return {
        ...state,
        updating: true,
        step: 'story',
        answers: state.answers.map((a, i) => (i === UPDATE_INDEX ? [] : a)),
      };
    case 'finishUpdate':
      return { ...state, updating: false, step: 'summary' };
    case 'cvParsed':
    case 'cvChanged':
      return { ...state, cv: action.cv };
    case 'matchFound':
      return { ...state, step: 'match' };
    case 'decline': {
      const matchIndex = (state.matchIndex + 1) % MATCHES.length;
      return {
        ...state,
        matchIndex,
        declinedOnce: true,
        theirRecordingConsent: MATCHES[matchIndex].recordingConsent,
        step: 'finding',
      };
    }
    case 'bothYes':
      return { ...state, step: 'both-yes' };
    case 'setRecording':
      return { ...state, recordingConsent: action.value };
    case 'setTheirRecording':
      return { ...state, theirRecordingConsent: action.value };
    case 'persona':
      return { ...state, persona: action.persona, visit: state.visit + 1 };
    case 'guide':
      return { ...state, guide: action.status };
    case 'seeSeekerSide':
      return {
        ...state,
        persona: 'seeker',
        step: 'both-yes',
        matchIndex: 0,
        theirRecordingConsent: MATCHES[0].recordingConsent,
        visit: state.visit + 1,
      };
    case 'restart':
      return { ...INITIAL_STATE, visit: state.visit + 1 };
  }
}
