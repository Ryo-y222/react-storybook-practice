import type { Meta, StoryObj } from '@storybook/react';
import { CommonButton } from './CommonButton';

const meta: Meta<typeof CommonButton> = {
  title: 'Atoms/CommonButton', // Storybook サイドバーの表示階層
  component: CommonButton,
  tags: ['autodocs'], // 自動ドキュメント生成を有効化（オプション）
};

export default meta;
type Story = StoryObj<typeof CommonButton>;

export const Default: Story = {
  args: {
    children: 'クリック',
    type: 'button',
    onClick: () => alert('クリックされました！'),
  },
};

export const Disabled: Story = {
  args: {
    children: '無効化',
    type: 'button',
    disabled: true,
  },
};

export const SubmitButton: Story = {
  args: {
    children: '送信',
    type: 'submit',
  },
};
