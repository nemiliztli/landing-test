import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { SESSIONS } from '../data/script';
import { StoryScreen } from './StoryScreen';

const [S0, S1, S2] = SESSIONS;
const FULL = [S0.samples, S1.samples, S2.samples, []];

const meta = {
  component: StoryScreen,
  tags: ['ai-generated'],
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div id="root">
        <main className="flex flex-1 flex-col">
          <Story />
        </main>
      </div>
    ),
  ],
  args: { answers: [[], [], [], []], updating: false, onAnswer: fn(), onAllDone: fn(), onUpdateDone: fn() },
} satisfies Meta<typeof StoryScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FirstQuestion: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByRole('button', { name: 'Send' })).toBeDisabled();
    await userEvent.click(canvas.getByRole('button', { name: /use a sample answer/i }));
    await expect(canvas.getByLabelText('Your answer')).toHaveValue(S0.samples[0]);
    await userEvent.click(canvas.getByRole('button', { name: 'Send' }));
    await expect(args.onAnswer).toHaveBeenCalledWith(0, S0.samples[0]);
  },
};
export const MidSession: Story = { args: { answers: [[S0.samples[0]], [], [], []] } };
export const SessionDone: Story = {
  args: { answers: [S0.samples, [], [], []] },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('heading', { name: 'Session 1 done' })).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Start session 2' }));
    await canvas.findByText(S1.opener);
  },
};
export const Paused: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Pause for now' }));
    await userEvent.click(await canvas.findByRole('button', { name: 'Resume' }));
    await expect(canvas.getByLabelText('Your answer')).toBeVisible();
  },
};
export const VoiceMode: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('radio', { name: 'Speak' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Start speaking' }));
    await canvas.findByText('Listening…');
    await userEvent.click(canvas.getByRole('button', { name: 'Stop speaking' }));
    await expect(args.onAnswer).toHaveBeenCalledWith(0, S0.samples[0]);
  },
};
export const AllDone: Story = {
  args: { answers: FULL },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Next: add your CV' }));
    await expect(args.onAllDone).toHaveBeenCalled();
  },
};
export const Updating: Story = { args: { answers: FULL, updating: true } };
