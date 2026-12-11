import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { AfterScreen } from './AfterScreen';

const meta = {
  component: AfterScreen,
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
  args: { onSeeGuide: fn() },
} satisfies Meta<typeof AfterScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.type(canvas.getByLabelText('What was useful?'), 'Hearing how he found his first team.');
    await userEvent.click(canvas.getByRole('button', { name: 'Save my reflection' }));
    await canvas.findByText('Saved. Only you see this.');
    await userEvent.click(canvas.getByRole('button', { name: 'See what a guide sees' }));
    await expect(args.onSeeGuide).toHaveBeenCalled();
  },
};
