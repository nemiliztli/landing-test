import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { DemoMenu } from './DemoMenu';

const meta = {
  component: DemoMenu,
  tags: ['ai-generated'],
  args: { persona: 'seeker', step: 'welcome', onJump: fn(), onPersona: fn(), onRestart: fn() },
  decorators: [
    (Story) => (
      <div className="relative flex justify-end p-5" style={{ minHeight: 640 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DemoMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};
export const JumpToStep: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const toggle = canvas.getByRole('button', { name: /demo menu/i });
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(canvas.getByRole('button', { name: /add your cv/i }));
    await expect(args.onJump).toHaveBeenCalledWith('cv');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  },
};
export const SwitchPersona: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: /demo menu/i }));
    await userEvent.click(canvas.getByRole('radio', { name: /guide/i }));
    await expect(args.onPersona).toHaveBeenCalledWith('guide');
  },
};
export const EscapeCloses: Story = {
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole('button', { name: /demo menu/i });
    await userEvent.click(toggle);
    await userEvent.keyboard('{Escape}');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toHaveFocus();
  },
};
export const GuideActive: Story = {
  args: { persona: 'guide' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: /demo menu/i })).toHaveTextContent('Guide view');
  },
};
