import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router'; // TabList 内の NavigationLink 用（必要なら）
import { MyPageTabs } from './MyPageTabs';

const meta: Meta<typeof MyPageTabs> = {
  title: 'Organisms/MyPageTabs',
  component: MyPageTabs,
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
type Story = StoryObj<typeof MyPageTabs>;

export const Default: Story = {};
