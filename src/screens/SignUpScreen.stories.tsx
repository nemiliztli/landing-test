import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { SignUpScreen } from './SignUpScreen';

const meta = {
  component: SignUpScreen,
  tags: ['ai-generated'],
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div id="root">
        <main className="flex flex-1 flex-col">
          <Story />
        </main>
      </div>
    ),
  ],
  args: { initialEmail: '', initialConsent: false, onSubmit: fn() },
} satisfies Meta<typeof SignUpScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('switch', { name: /allow call recording/i })).not.toBeChecked();
  },
};
export const EmptyEmail: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Sign up' }));
    await canvas.findByText('Enter your email address.');
    const input = canvas.getByLabelText('Email');
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(input).toHaveFocus();
    await expect(args.onSubmit).not.toHaveBeenCalled();
  },
};
export const InvalidEmail: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText('Email'), 'lucia');
    await userEvent.click(canvas.getByRole('button', { name: 'Sign up' }));
    await canvas.findByText(/like name@example.com/);
  },
};
export const ValidWithConsent: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.type(canvas.getByLabelText('Email'), 'lucia@example.com');
    await userEvent.click(canvas.getByRole('switch', { name: /allow call recording/i }));
    await userEvent.click(canvas.getByRole('button', { name: 'Sign up' }));
    await expect(args.onSubmit).toHaveBeenCalledWith('lucia@example.com', true);
  },
};
