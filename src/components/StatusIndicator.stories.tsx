import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatusIndicator } from './StatusIndicator';

const meta = {
  component: StatusIndicator,
  tags: ['ai-generated'],
  args: { status: 'pending' },
  argTypes: { status: { control: 'radio', options: ['pending', 'waiting', 'connected'] } },
} satisfies Meta<typeof StatusIndicator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Pending: Story = {};
export const Waiting: Story = { args: { status: 'waiting' } };
export const Connected: Story = { args: { status: 'connected' } };
