import type { Meta, StoryObj } from '@storybook/react';
import PaginationSample from './PaginationSample';

const meta: Meta<typeof PaginationSample> = {
  title: 'Organisms/PaginationSample',
  component: PaginationSample,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof PaginationSample>;

export const Default: Story = {
  args: {
    useMock: true, 
  },
};
