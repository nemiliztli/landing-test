import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { FindingScreen } from './FindingScreen';

const meta = {
  component: FindingScreen,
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
  args: { afterDecline: false, onSimulateMatch: fn() },
} satisfies Meta<typeof FindingScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: /simulate a match/i }));
    await expect(args.onSimulateMatch).toHaveBeenCalled();
  },
};
export const AfterDecline: Story = { args: { afterDecline: true } };
