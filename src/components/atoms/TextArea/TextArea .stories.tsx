import type { Meta, StoryObj } from '@storybook/react';
import { TextArea } from './TextArea';

const meta: Meta<typeof TextArea> = {
  title: 'Atoms/TextArea',
  component: TextArea,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof TextArea>;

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
    value: '初期テキストです',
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
