import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router'; // Navigation 内の NavLink 用
import { BaseLayout } from './BaseLayout';

const meta: Meta<typeof BaseLayout> = {
  title: 'Organisms/BaseLayout',
  component: BaseLayout,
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
type Story = StoryObj<typeof BaseLayout>;

export const Default: Story = {
  args: {
    title: 'サンプルページ',
    children: (
      <div>
        <p>ここは BaseLayout 内の children です。</p>
        <p>コンテンツをここに入れます。</p>
      </div>
    ),
  },
};
