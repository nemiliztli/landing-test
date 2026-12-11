import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { MATCHES } from '../data/mock';
import { MatchScreen } from './MatchScreen';

const meta = {
  component: MatchScreen,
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
  args: { match: MATCHES[0], onBothYes: fn(), onDecline: fn() },
} satisfies Meta<typeof MatchScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Proposal: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.queryByText(/daniel/i)).toBeNull();
    await expect(canvas.queryByRole('img', { name: /photo placeholder/i })).toBeNull();
  },
};
export const SecondMatch: Story = {
  args: { match: MATCHES[1] },
  play: async ({ canvas }) => {
    await expect(canvas.queryByText(/amara/i)).toBeNull();
  },
};
export const Accepted: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: /i.d like to meet/i }));
    await canvas.findByText('You said yes. Waiting for them');
    await userEvent.click(canvas.getByRole('button', { name: /simulate their yes/i }));
    await expect(args.onBothYes).toHaveBeenCalled();
    await expect(canvas.queryByText(/daniel/i)).toBeNull();
  },
};
