import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { MOCK_CV } from '../data/mock';
import { CvSummary } from './CvSummary';

const meta = {
  component: CvSummary,
  tags: ['ai-generated'],
  args: { value: MOCK_CV, onChange: fn() },
  decorators: [
    (Story) => (
      <>
        <h2 className="text-section">What we found</h2>
        <Story />
      </>
    ),
  ],
} satisfies Meta<typeof CvSummary>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Read: Story = {};
export const Editing: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Correct something' }));
    const role = canvas.getByLabelText('Role 1');
    await userEvent.clear(role);
    await userEvent.type(role, 'Senior strategy consultant, Bogotá, 2022–2024');
    await userEvent.click(canvas.getByRole('button', { name: 'Save changes' }));
    await expect(args.onChange).toHaveBeenCalledWith(
      expect.objectContaining({ roles: expect.arrayContaining(['Senior strategy consultant, Bogotá, 2022–2024']) }),
    );
  },
};
