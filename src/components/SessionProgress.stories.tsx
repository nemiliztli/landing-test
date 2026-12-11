import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { SESSIONS } from '../data/script';
import { SessionProgress } from './SessionProgress';

const meta = {
  component: SessionProgress,
  tags: ['ai-generated'],
  args: { titles: SESSIONS.map((s) => s.title), current: 0 },
  argTypes: { current: { control: { type: 'range', min: 0, max: 3 } } },
} satisfies Meta<typeof SessionProgress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FirstSession: Story = {};
export const SecondSession: Story = {
  args: { current: 1 },
  play: async ({ canvas }) => {
    const items = canvas.getAllByRole('listitem');
    await expect(items[1]).toHaveAttribute('aria-current', 'step');
  },
};
export const AllDone: Story = { args: { current: 3 } };
