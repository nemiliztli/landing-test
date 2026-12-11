import type { Meta, StoryObj } from '@storybook/react-vite';
import { MATCHES, SEEKER } from '../data/mock';
import { PersonCard } from './PersonCard';

const daniel = MATCHES[0];

const meta = {
  component: PersonCard,
  tags: ['ai-generated'],
  args: {
    name: `${daniel.name}, ${daniel.age}`,
    initials: daniel.initials,
    tone: daniel.tone,
    grewUp: daniel.grewUp,
    more: daniel.more,
    avatarLabel: 'Photo placeholder for Daniel',
  },
} satisfies Meta<typeof PersonCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Daniel: Story = {};
export const You: Story = {
  args: {
    name: 'You (Lucía)',
    initials: SEEKER.initials,
    tone: SEEKER.tone,
    grewUp: SEEKER.grewUp,
    more: SEEKER.more,
    avatarLabel: 'Photo placeholder for you',
    note: 'Daniel can now see this about you.',
  },
};
