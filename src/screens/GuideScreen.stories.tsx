import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { GuideScreen } from './GuideScreen';

const meta = {
  component: GuideScreen,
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
  args: { status: 'request', onStatus: fn(), onSeeSeekerSide: fn() },
  argTypes: { status: { control: 'radio', options: ['request', 'waiting', 'connected', 'declined'] } },
} satisfies Meta<typeof GuideScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Request: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.queryByText(/lucía/i)).toBeNull();
    await expect(canvas.queryByRole('img', { name: /photo placeholder/i })).toBeNull();
    await userEvent.click(canvas.getByRole('button', { name: /i.d like to meet/i }));
    await expect(args.onStatus).toHaveBeenCalledWith('waiting');
  },
};
export const Waiting: Story = { args: { status: 'waiting' } };
export const Connected: Story = {
  args: { status: 'connected' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: /lucía/i })).toBeVisible();
  },
};
export const Declined: Story = { args: { status: 'declined' } };
