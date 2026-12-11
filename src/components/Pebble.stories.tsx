import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Pebble, type Tone } from './Pebble';

const TONE_LIST: Tone[] = ['forest', 'cobalt', 'ink', 'orange', 'ochre', 'warm'];

const meta = {
  component: Pebble,
  tags: ['ai-generated'],
  args: { label: 'Pebble' },
  argTypes: {
    shape: { control: 'radio', options: ['a', 'b'] },
    variant: { control: 'radio', options: ['solid', 'outline'] },
    tone: { control: 'select', options: TONE_LIST },
    size: { control: { type: 'range', min: 16, max: 240 } },
  },
} satisfies Meta<typeof Pebble>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Solid: Story = {
  // No browser to look at: prove the SVG mask applied and the element has size.
  play: async ({ canvas }) => {
    const el = canvas.getByRole('img', { name: 'Pebble' });
    const style = getComputedStyle(el);
    const mask = style.maskImage || style.webkitMaskImage;
    await expect(mask).not.toBe('none');
    await expect(mask).not.toBe('');
    await expect(el.getBoundingClientRect().width).toBeGreaterThan(0);
    await expect(el.getBoundingClientRect().height).toBeGreaterThan(0);
  },
};
export const Outline: Story = { args: { variant: 'outline', tone: 'ink' } };
export const AllTones: Story = {
  render: () => (
    <div className="flex gap-4">
      {TONE_LIST.map((tone) => (
        <Pebble key={tone} tone={tone} label={tone} />
      ))}
    </div>
  ),
};
export const Avatar: Story = {
  args: { tone: 'forest', size: 96, children: 'D', label: 'Photo placeholder for Daniel' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: /photo placeholder for daniel/i })).toBeVisible();
  },
};
