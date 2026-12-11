import type { Meta, StoryObj } from '@storybook/react-vite';
import { MATCHES, SEEKER } from '../data/mock';
import { MatchCard } from './MatchCard';

const meta = {
  component: MatchCard,
  tags: ['ai-generated'],
  args: { extract: MATCHES[0].extract, reasons: MATCHES[0].reasons },
} satisfies Meta<typeof MatchCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ForSeeker: Story = {};
export const ForGuide: Story = { args: { extract: SEEKER.extract, reasons: SEEKER.reasonsForGuide } };
