import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { RecordingIndicator } from './RecordingIndicator';

const meta = {
  component: RecordingIndicator,
  tags: ['ai-generated'],
  args: { you: true, them: true },
  decorators: [
    (Story) => (
      <div className="surface-dark p-6">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof RecordingIndicator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BothAgreed: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Recording')).toBeVisible();
  },
};
const hidden: Story['play'] = async ({ canvas }) => {
  await expect(canvas.queryByText('Recording')).toBeNull();
};
export const OnlyYou: Story = { args: { them: false }, play: hidden };
export const OnlyThem: Story = { args: { you: false }, play: hidden };
export const Neither: Story = { args: { you: false, them: false }, play: hidden };
