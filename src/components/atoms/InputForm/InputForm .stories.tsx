import type { Meta, StoryObj } from '@storybook/react';
import { InputForm } from './InputForm';

const meta: Meta<typeof InputForm> = {
  title: 'Atoms/InputForm', // Storybookサイドバーでの表示名
  component: InputForm,
  tags: ['autodocs'], // 自動ドキュメント生成用（オプション）
};

export default meta;
type Story = StoryObj<typeof InputForm>;

export const Default: Story = {
  args: {
    placeholder: 'ここに入力してください',
    value: '',
    onChange: (e) => console.log('入力内容:', e.target.value),
  },
};

export const WithInitialValue: Story = {
  args: {
    placeholder: '初期値あり',
    value: '初期値テキスト',
    onChange: (e) => console.log('入力内容:', e.target.value),
  },
};

export const Disabled: Story = {
  args: {
    placeholder: '無効化されています',
    value: '',
    disabled: true,
  },
};
