import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import App from './App';
import { MOCK_CV } from './data/mock';
import { SESSIONS, UPDATE_SESSION } from './data/script';

const meta = {
  component: App,
  tags: ['ai-generated'],
  parameters: { layout: 'fullscreen' },
  argTypes: { initialState: { control: 'object' } },
  // index.css styles the #root mount node from index.html
  decorators: [
    (Story) => (
      <div id="root">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof App>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CssCheck: Story = {
  play: async ({ canvas }) => {
    const heading = canvas.getByRole('heading', { level: 1, name: /find the people who.ve lived/i });
    await expect(getComputedStyle(document.body).backgroundColor).toBe('rgb(242, 239, 228)'); // base layer
    await expect(getComputedStyle(heading).fontFamily).toContain('Familjen Grotesk'); // @theme --font-sans
    const join = canvas.getByRole('button', { name: /join nemili/i });
    await expect(getComputedStyle(join).backgroundColor).toBe('rgb(221, 103, 70)'); // Tailwind utility bg-orange
  },
};

const S = SESSIONS;
const clickMeet = /i.d like to meet/i;

export const WelcomeToFirstQuestion: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Join Nemili' }));
    await expect(canvas.getByRole('heading', { level: 1, name: 'Join Nemili' })).toHaveFocus();
    await userEvent.click(canvas.getByRole('button', { name: 'Sign up' }));
    await canvas.findByText('Enter your email address.');
    await userEvent.type(canvas.getByLabelText('Email'), 'lucia@example.com');
    await userEvent.click(canvas.getByRole('switch', { name: /allow call recording/i }));
    await userEvent.click(canvas.getByRole('button', { name: 'Sign up' }));
    await expect(canvas.getByRole('heading', { level: 1, name: 'Tell us your story' })).toHaveFocus();
    await expect(canvas.getByText(S[0].opener)).toBeVisible();
    // Sign-up consent reaches the call (Daniel consents by default).
    await userEvent.click(canvas.getByRole('button', { name: /demo menu/i }));
    await userEvent.click(canvas.getByRole('button', { name: 'The conversation' }));
    await expect(canvas.getByText('Recording')).toBeVisible();
  },
};

export const RevisitedScreensFocusH1: Story = {
  args: {
    initialState: {
      step: 'story',
      answers: [S[0].samples, S[1].samples, S[2].samples, []],
      cv: MOCK_CV,
    },
  },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('heading', { level: 1, name: 'Tell us your story' })).toHaveFocus();
    await userEvent.click(canvas.getByRole('button', { name: /demo menu/i }));
    await userEvent.click(canvas.getByRole('button', { name: 'Add your CV' }));
    await expect(canvas.getByRole('heading', { level: 1, name: 'Add your CV' })).toHaveFocus();
  },
};

export const PersonaSwitchKeepsStep: Story = {
  args: { initialState: { step: 'cv' } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /demo menu/i }));
    await userEvent.click(canvas.getByRole('radio', { name: 'Guide view' }));
    await expect(canvas.getByRole('heading', { level: 1, name: 'Someone would like your perspective' })).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: /demo menu/i }));
    await userEvent.click(canvas.getByRole('radio', { name: 'Seeker view' }));
    await expect(canvas.getByRole('heading', { level: 1, name: 'Add your CV' })).toBeVisible();
  },
};

export const ConversationByText: Story = {
  args: {
    initialState: {
      step: 'story',
      answers: [[S[0].samples[0], S[0].samples[1]], [S[1].samples[0], S[1].samples[1]], [S[2].samples[0]], []],
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /use a sample answer/i }));
    await userEvent.click(canvas.getByRole('button', { name: 'Send' }));
    await canvas.findByText(S[2].replies[1], {}, { timeout: 3000 });
    await expect(canvas.getByRole('heading', { name: 'All three sessions done' })).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Next: add your CV' }));
    await expect(canvas.getByRole('heading', { level: 1, name: 'Add your CV' })).toBeVisible();
  },
};

export const ConversationByVoice: Story = {
  args: { initialState: { step: 'story' } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('radio', { name: 'Speak' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Start speaking' }));
    await canvas.findByText('Listening…');
    await userEvent.click(canvas.getByRole('button', { name: 'Stop speaking' }));
    await canvas.findByText(S[0].samples[0]);
    await canvas.findByText(S[0].replies[0], {}, { timeout: 3000 });
  },
};

export const CvToYourStory: Story = {
  args: { initialState: { step: 'cv' } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.upload(
      canvas.getByLabelText('Choose a file'),
      new File(['cv'], 'lucia-cv.pdf', { type: 'application/pdf' }),
    );
    await canvas.findByRole('heading', { name: 'What we found' }, { timeout: 3000 });
    await userEvent.click(canvas.getByRole('button', { name: 'Correct something' }));
    const role = canvas.getByLabelText('Role 1');
    await userEvent.clear(role);
    await userEvent.type(role, 'Lead strategy consultant, Bogotá, 2022–2024');
    await userEvent.click(canvas.getByRole('button', { name: 'Save changes' }));
    await expect(canvas.getByText('Lead strategy consultant, Bogotá, 2022–2024')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Continue' }));
    await expect(canvas.getByRole('heading', { level: 1, name: 'Your story' })).toBeVisible();
  },
};

export const TalkToNemiliAgain: Story = {
  args: { initialState: { step: 'summary' } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Talk to Nemili again' }));
    await canvas.findByText(UPDATE_SESSION.opener);
    await userEvent.click(canvas.getByRole('button', { name: /use a sample answer/i }));
    await userEvent.click(canvas.getByRole('button', { name: 'Send' }));
    await canvas.findByText(UPDATE_SESSION.replies[0], {}, { timeout: 3000 });
    await userEvent.click(canvas.getByRole('button', { name: 'Back to your story' }));
    await expect(canvas.getByText('Recently added')).toBeVisible();
    await expect(canvas.getByText(UPDATE_SESSION.samples[0])).toBeVisible();
  },
};

export const FindAndAccept: Story = {
  args: { initialState: { step: 'summary' } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Find my connection' }));
    await expect(canvas.getByRole('heading', { level: 1, name: 'Finding your connection' })).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: /simulate a match/i }));
    await expect(canvas.getByRole('heading', { level: 1, name: 'Someone worth talking to' })).toBeVisible();
    await expect(canvas.queryByText(/daniel/i)).toBeNull();
    await expect(canvas.queryByRole('img', { name: /photo placeholder/i })).toBeNull();
    await userEvent.click(canvas.getByRole('button', { name: clickMeet }));
    await canvas.findByText('You said yes. Waiting for them');
    await userEvent.click(canvas.getByRole('button', { name: /simulate their yes/i }));
    await expect(canvas.getByRole('heading', { level: 1, name: 'You both said yes' })).toBeVisible();
    await expect(canvas.getByRole('heading', { name: /daniel, 34/i })).toBeVisible();
  },
};

export const NotThisTimeLeadsToNextMatch: Story = {
  args: { initialState: { step: 'match' } },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText(/grew up in Lima/)).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Not this time' }));
    await userEvent.click(canvas.getByRole('radio', { name: /timing/i }));
    await userEvent.click(canvas.getByRole('button', { name: 'Continue' }));
    await expect(canvas.getByRole('heading', { level: 1, name: 'Finding your connection' })).toBeVisible();
    await expect(canvas.getByText(/someone else who fits your path/)).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: /simulate a match/i }));
    await canvas.findByText(/grew up in Nairobi/);
    await expect(canvas.queryByText(/grew up in Lima/)).toBeNull();
  },
};

export const MeetAndCallWithRecording: Story = {
  args: { initialState: { step: 'both-yes', recordingConsent: true } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('radio', { name: 'Tuesday, 18:00' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Confirm' }));
    await userEvent.click(await canvas.findByRole('button', { name: /skip to the call/i }));
    await expect(canvas.getByRole('heading', { level: 1, name: 'Your call with Daniel' })).toBeVisible();
    await expect(canvas.getByText('Recording')).toBeVisible();
    await userEvent.click(canvas.getByRole('switch', { name: /allow call recording/i }));
    await expect(canvas.queryByText('Recording')).toBeNull();
    await expect(canvas.getByText(/this call is not recorded/i)).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Leave call' }));
    await expect(canvas.getByRole('heading', { level: 1, name: 'How was your conversation?' })).toBeVisible();
    await expect(canvas.getByText(/that someone could be you/)).toBeVisible();
  },
};

export const GuideViewAccept: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /demo menu/i }));
    await userEvent.click(canvas.getByRole('radio', { name: /guide/i }));
    const h1 = canvas.getByRole('heading', { level: 1, name: 'Someone would like your perspective' });
    await expect(h1).toHaveFocus();
    await expect(canvas.queryByText(/lucía/i)).toBeNull();
    await userEvent.click(canvas.getByRole('button', { name: clickMeet }));
    await userEvent.click(await canvas.findByRole('button', { name: /simulate their yes/i }));
    await expect(await canvas.findByRole('heading', { name: /lucía, 29/i })).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: /see luc.a.s side/i }));
    await expect(canvas.getByRole('heading', { level: 1, name: 'You both said yes' })).toBeVisible();
  },
};

export const GuideDeclines: Story = {
  args: { initialState: { persona: 'guide' } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Not this time' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Continue' }));
    await expect(await canvas.findByRole('heading', { name: 'Thanks for telling us' })).toBeVisible();
  },
};

export const DemoMenuJumpAndRestart: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /demo menu/i }));
    await userEvent.click(canvas.getByRole('button', { name: 'Match proposal' }));
    await expect(canvas.getByRole('heading', { level: 1, name: 'Someone worth talking to' })).toHaveFocus();
    await userEvent.click(canvas.getByRole('button', { name: /demo menu/i }));
    await userEvent.click(canvas.getByRole('button', { name: 'Restart demo' }));
    await expect(canvas.getByRole('heading', { level: 1, name: /find the people who.ve lived/i })).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Join Nemili' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Sign up' }));
    await canvas.findByText('Enter your email address.');
  },
};
