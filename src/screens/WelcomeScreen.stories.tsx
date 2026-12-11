import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { WelcomeScreen } from './WelcomeScreen';

const meta = {
  component: WelcomeScreen,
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
  args: { onJoin: fn() },
} satisfies Meta<typeof WelcomeScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Join Nemili' }));
    await expect(args.onJoin).toHaveBeenCalled();
    await expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(document.documentElement.clientWidth);
  },
};
