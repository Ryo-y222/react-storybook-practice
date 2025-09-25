import type { Meta, StoryObj } from '@storybook/react';
import { TabButton } from './TabButton';

const meta: Meta<typeof TabButton> = {
  title: 'Atoms/TabButton',
  component: TabButton,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof TabButton>;

export const Default: Story = {
  args: {
    label: 'タブ1',
    isActive: false,
    onClick: () => alert('タブ1がクリックされました！'),
  },
};

export const Active: Story = {
  args: {
    label: 'タブ1',
    isActive: true,
    onClick: () => alert('アクティブタブがクリックされました！'),
  },
};

export const AnotherTab: Story = {
  args: {
    label: 'タブ2',
    isActive: false,
    onClick: () => alert('タブ2がクリックされました！'),
  },
};
