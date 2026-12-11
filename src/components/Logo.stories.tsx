import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Logo } from './Logo';

const dark = [
  (Story: () => React.JSX.Element) => (
    <div className="surface-dark p-6">
      <Story />
    </div>
  ),
];

const meta = {
  component: Logo,
  tags: ['ai-generated'],
  argTypes: {
    kind: { control: 'radio', options: ['full', 'symbol'] },
    variant: { control: 'select', options: ['color', 'reverse', 'black'] },
    width: { control: { type: 'range', min: 10, max: 400 } },
  },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Color: Story = {};
export const Black: Story = { args: { variant: 'black' } };
export const Reverse: Story = { args: { variant: 'reverse' }, decorators: dark };
export const Symbol: Story = { args: { kind: 'symbol', width: 48 } };
export const SymbolReverse: Story = { args: { kind: 'symbol', variant: 'reverse', width: 48 }, decorators: dark };
export const MinimumSize: Story = {
  args: { width: 10 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: 'Nemili' })).toHaveAttribute('width', '65');
  },
};
