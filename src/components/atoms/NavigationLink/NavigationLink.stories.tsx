import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router'; // NavLink 用に必要
import { NavigationLink } from './NavigationLink';

const meta: Meta<typeof NavigationLink> = {
  title: 'Atoms/NavigationLink',
  component: NavigationLink,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <MemoryRouter>
        <ul>
          <Story />
        </ul>
      </MemoryRouter>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof NavigationLink>;

export const Default: Story = {
  args: {
    title: 'ホーム',
    linkPath: '/',
  },
};

export const AboutPage: Story = {
  args: {
    title: 'アバウト',
    linkPath: '/about',
  },
};

export const ContactPage: Story = {
  args: {
    title: 'コンタクト',
    linkPath: '/contact',
  },
};
