import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router';
import { LoginTemplate } from './LoginTemplate';

const meta: Meta<typeof LoginTemplate> = {
  title: 'Templates/LoginTemplate',
  component: LoginTemplate,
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
type Story = StoryObj<typeof LoginTemplate>;

export const Default: Story = {};
