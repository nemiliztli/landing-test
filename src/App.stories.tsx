import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import App from './App';

const meta = {
  component: App,
  tags: ['ai-generated'],
  parameters: { layout: 'fullscreen' },
  // index.css styles the #root mount node from index.html
  decorators: [
    (Story) => (
      <div id="root">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof App>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const counter = canvas.getByRole('button', { name: /count is 0/i });
    await userEvent.click(counter);
    await expect(counter).toHaveTextContent('Count is 1');
  },
};

export const CssCheck: Story = {
  play: async ({ canvas }) => {
    const heading = canvas.getByRole('heading', { level: 1, name: /get started/i });
    // index.css sets h1 letter-spacing: -1.68px — fails if the global CSS did not load.
    await expect(getComputedStyle(heading).letterSpacing).toBe('-1.68px');
  },
};
