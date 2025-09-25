import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { action } from 'storybook/actions';
import { ConfirmModal } from './ConfirmModal';
import { CommonButton } from '../../atoms/CommonButton'; // Storybook 内でモーダルを開くボタン用

const meta: Meta<typeof ConfirmModal> = {
  title: 'Molecules/ConfirmModal',
  component: ConfirmModal,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ConfirmModal>;

export const Interactive: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);

    const handleCancel = () => {
      action('onCancel')();
      setIsOpen(false);
    };

    const handleConfirm = () => {
      action('onConfirm')();
      setIsOpen(false);
    };

    return (
      <div>
        <CommonButton onClick={() => setIsOpen(true)}>
          モーダルを開く
        </CommonButton>
        <ConfirmModal
          isOpen={isOpen}
          title="申し込み確認"
          message="本当にこのプロジェクトに申し込みますか？"
          onCancel={handleCancel}
          onConfirm={handleConfirm}
        />
      </div>
    );
  },
};
