import type { Meta, StoryObj } from '@storybook/react-vite';
import { SESSIONS } from '../data/script';
import { ChatMessage } from './ChatMessage';

const meta = {
  component: ChatMessage,
  tags: ['ai-generated'],
  args: { from: 'nemili' },
  decorators: [
    (Story) => (
      <ol className="flex flex-col gap-4">
        <Story />
      </ol>
    ),
  ],
} satisfies Meta<typeof ChatMessage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FromNemili: Story = { args: { children: SESSIONS[0].opener } };
export const FromYou: Story = { args: { from: 'you', children: SESSIONS[0].samples[0] } };
export const Thinking: Story = { args: { from: 'nemili', thinking: true } };
