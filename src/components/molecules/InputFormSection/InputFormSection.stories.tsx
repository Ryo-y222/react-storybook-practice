import type { Meta, StoryObj } from '@storybook/react';
import { action } from 'storybook/actions';
import { InputFormSection } from './InputFormSection';

const meta: Meta<typeof InputFormSection> = {
  title: 'Molecules/InputFormSection',
  component: InputFormSection,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof InputFormSection>;

export const Default: Story = {
  args: {
    placeholder: 'タイトルを入力してください',
    value: '',
    onChange: action('onChange'), // Storybook actions でイベントを記録
  },
};

export const WithError: Story = {
  args: {
    placeholder: 'タイトルを入力してください',
    value: '',
    errorMessage: 'タイトルは必須です',
    onChange: action('onChange'),
  },
};

export const WithInitialValue: Story = {
  args: {
    placeholder: 'タイトルを入力してください',
    value: '初期タイトル',
    onChange: action('onChange'),
  },
};
