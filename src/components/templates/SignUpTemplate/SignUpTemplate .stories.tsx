import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router';
import { SignUpTemplate } from './SignUpTemplate';

const meta: Meta<typeof SignUpTemplate> = {
  title: 'Templates/SignUpTemplate',
  component: SignUpTemplate,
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
type Story = StoryObj<typeof SignUpTemplate>;

export const Default: Story = {};
