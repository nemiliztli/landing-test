import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, waitFor } from 'storybook/test';
import { MatchDecision } from './MatchDecision';

const meta = {
  component: MatchDecision,
  tags: ['ai-generated'],
  args: { onAccept: fn(), onDecline: fn() },
} satisfies Meta<typeof MatchDecision>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: /i.d like to meet/i }));
    await expect(args.onAccept).toHaveBeenCalled();
  },
};
export const DeclineWithReason: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Not this time' }));
    await userEvent.click(canvas.getByRole('radio', { name: /timing/i }));
    await userEvent.click(canvas.getByRole('button', { name: 'Continue' }));
    await expect(args.onDecline).toHaveBeenCalledWith('timing');
  },
};
export const DeclineWithoutReason: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Not this time' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Continue' }));
    await expect(args.onDecline).toHaveBeenCalledWith(undefined);
  },
};
export const GoBack: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Not this time' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Go back' }));
    await waitFor(() => expect(canvas.getByRole('button', { name: /not this time/i })).toHaveFocus());
  },
};
