import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router'; // NavigationLink 内の NavLink 用
import { Navigation } from './Navigation';

const meta: Meta<typeof Navigation> = {
  title: 'Molecules/Navigation',
  component: Navigation,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Navigation>;

export const Default: Story = {};
