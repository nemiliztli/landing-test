import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { VoiceControl } from './VoiceControl';

const meta = {
  component: VoiceControl,
  tags: ['ai-generated'],
  args: { state: 'idle', onToggle: fn() },
  argTypes: { state: { control: 'radio', options: ['idle', 'listening', 'processing', 'speaking'] } },
} satisfies Meta<typeof VoiceControl>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Idle: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: /start speaking/i }));
    await expect(args.onToggle).toHaveBeenCalled();
  },
};
export const Listening: Story = { args: { state: 'listening' } };
export const Processing: Story = {
  args: { state: 'processing' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: /start speaking/i })).toBeDisabled();
  },
};
export const Speaking: Story = { args: { state: 'speaking' } };
