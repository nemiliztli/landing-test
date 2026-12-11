import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { MATCHES } from '../data/mock';
import { CallScreen } from './CallScreen';

const meta = {
  component: CallScreen,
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
  args: {
    match: MATCHES[0],
    youConsent: true,
    themConsent: true,
    onYouConsent: fn(),
    onThemConsent: fn(),
    onLeave: fn(),
  },
} satisfies Meta<typeof CallScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BothConsented: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText('Recording')).toBeVisible();
    const mute = canvas.getByRole('button', { name: 'Mute' });
    await userEvent.click(mute);
    await expect(mute).toHaveAttribute('aria-pressed', 'true');
  },
};
const notRecorded: Story['play'] = async ({ canvas }) => {
  await expect(canvas.queryByText('Recording')).toBeNull();
  await expect(canvas.getByText(/this call is not recorded/i)).toBeVisible();
};
export const YouDidNotConsent: Story = { args: { youConsent: false }, play: notRecorded };
export const TheyDidNotConsent: Story = { args: { themConsent: false }, play: notRecorded };
