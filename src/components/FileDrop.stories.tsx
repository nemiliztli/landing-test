import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { FileDrop } from './FileDrop';

const meta = {
  component: FileDrop,
  tags: ['ai-generated'],
  args: { onFile: fn() },
} satisfies Meta<typeof FileDrop>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.upload(
      canvas.getByLabelText('Choose a file'),
      new File(['cv'], 'lucia-cv.pdf', { type: 'application/pdf' }),
    );
    await expect(args.onFile).toHaveBeenCalledWith(expect.objectContaining({ name: 'lucia-cv.pdf' }));
  },
};
