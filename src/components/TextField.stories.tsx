import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { TextField } from './TextField';

const meta = {
  component: TextField,
  tags: ['ai-generated'],
  args: { label: 'Email', value: '', onChange: fn() },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithHint: Story = { args: { hint: 'We use it only to tell you about your match.' } };
export const WithError: Story = {
  args: { value: 'lucia', error: 'Enter an email address like name@example.com.' },
  play: async ({ canvas }) => {
    const input = canvas.getByLabelText('Email');
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(input).toHaveAccessibleDescription(/like name@example.com/);
  },
};
export const Multiline: Story = { args: { label: 'Your answer', multiline: true } };
