import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { Button } from './Button';

const meta = {
  component: Button,
  tags: ['ai-generated'],
  args: { children: 'I’d like to meet', onClick: fn() },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'quiet', 'highlight', 'demo'] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button'));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};
export const Secondary: Story = { args: { variant: 'secondary' } };
export const Quiet: Story = { args: { variant: 'quiet' } };
export const Highlight: Story = { args: { variant: 'highlight', children: 'Join Nemili' } };
export const Demo: Story = { args: { variant: 'demo', children: 'Simulate a match' } };
export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button')).toBeDisabled();
  },
};
export const Pressed: Story = { args: { variant: 'secondary', 'aria-pressed': true, children: 'Mute' } };
export const OnDark: Story = {
  args: { variant: 'secondary' },
  decorators: [
    (Story) => (
      <div className="surface-dark p-6">
        <Story />
      </div>
    ),
  ],
};
