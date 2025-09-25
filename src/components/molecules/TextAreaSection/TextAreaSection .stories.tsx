import type { Meta, StoryObj } from '@storybook/react';
import { action } from 'storybook/actions';
import { TextAreaSection } from './TextAreaSection';

const meta: Meta<typeof TextAreaSection> = {
  title: 'Molecules/TextAreaSection',
  component: TextAreaSection,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof TextAreaSection>;

export const Default: Story = {
  args: {
    placeholder: '内容を入力してください',
    value: '',
    onChange: action('onChange'),
  },
};

export const WithInitialValue: Story = {
  args: {
    placeholder: '内容を入力してください',
    value: '初期テキストです',
    onChange: action('onChange'),
  },
};

export const WithError: Story = {
  args: {
    placeholder: '内容を入力してください',
    value: '',
    errorMessage: '内容は必須です',
    onChange: action('onChange'),
  },
};
