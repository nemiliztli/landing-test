import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { MATCHES } from '../data/mock';
import { BothYesScreen } from './BothYesScreen';

const meta = {
  component: BothYesScreen,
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
  args: { match: MATCHES[0], onNext: fn() },
} satisfies Meta<typeof BothYesScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByRole('button', { name: 'Confirm' })).toBeDisabled();
    await userEvent.click(canvas.getByRole('radio', { name: 'Tuesday, 18:00' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Confirm' }));
    await canvas.findByRole('heading', { name: /it.s confirmed/i });
    await userEvent.click(canvas.getByRole('button', { name: /skip to the call/i }));
    await expect(args.onNext).toHaveBeenCalledWith('app');
  },
};
export const InPerson: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('radio', { name: 'In person' }));
    await userEvent.click(canvas.getByRole('radio', { name: 'Thursday, 12:30' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Confirm' }));
    await userEvent.click(await canvas.findByRole('button', { name: /skip to after the conversation/i }));
    await expect(args.onNext).toHaveBeenCalledWith('person');
  },
};
