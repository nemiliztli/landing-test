import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { AppShell } from './AppShell';

const meta = {
  component: AppShell,
  tags: ['ai-generated'],
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div id="root">
        <Story />
      </div>
    ),
  ],
  args: {
    children: <p className="p-5">Screen content</p>,
    demoMenu: <span className="text-small italic">Demo menu</span>,
  },
} satisfies Meta<typeof AppShell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Light: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: 'Nemili' })).toBeVisible();
  },
};
export const Dark: Story = { args: { dark: true } };
