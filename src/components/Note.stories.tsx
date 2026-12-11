import type { Meta, StoryObj } from '@storybook/react-vite';
import { Note } from './Note';

const meta = {
  component: Note,
  tags: ['ai-generated'],
  args: { children: 'Nothing is shared until you both say yes.' },
  argTypes: { tone: { control: 'select', options: ['neutral', 'info', 'success', 'attention'] } },
} satisfies Meta<typeof Note>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = {
  args: {
    tone: 'info',
    title: 'Your privacy',
    children: (
      <ul className="list-disc pl-5">
        <li>Your story is used only to find your match. It’s never shown in full to anyone.</li>
        <li>Nothing about you is revealed until you and your match both say yes.</li>
      </ul>
    ),
  },
};
export const Success: Story = { args: { tone: 'success', children: 'Saved. Only you see this.' } };
export const Attention: Story = {
  args: { tone: 'attention', children: 'This isn’t an introduction yet. Nothing is shared until you both say yes.' },
};
export const Neutral: Story = { args: { tone: 'neutral', children: 'Paused. Your answers are saved.' } };
