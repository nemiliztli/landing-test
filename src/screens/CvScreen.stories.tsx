import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, waitFor } from 'storybook/test';
import { MOCK_CV } from '../data/mock';
import { CvScreen } from './CvScreen';

const meta = {
  component: CvScreen,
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
  args: { cv: null, onParsed: fn(), onChange: fn(), onContinue: fn() },
} satisfies Meta<typeof CvScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Upload: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.upload(
      canvas.getByLabelText('Choose a file'),
      new File(['cv'], 'lucia-cv.pdf', { type: 'application/pdf' }),
    );
    await canvas.findByText('Reading lucia-cv.pdf…');
    await waitFor(() => expect(args.onParsed).toHaveBeenCalled(), { timeout: 3000 });
  },
};
export const Parsed: Story = {
  args: { cv: MOCK_CV },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Continue' }));
    await expect(args.onContinue).toHaveBeenCalled();
  },
};
