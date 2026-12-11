import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { UPDATE_SESSION } from '../data/script';
import { SummaryScreen } from './SummaryScreen';

const meta = {
  component: SummaryScreen,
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
  args: { onTalkAgain: fn(), onFind: fn() },
} satisfies Meta<typeof SummaryScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithRecentUpdate: Story = {
  args: { recentUpdate: UPDATE_SESSION.samples[0] },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Recently added')).toBeVisible();
  },
};
