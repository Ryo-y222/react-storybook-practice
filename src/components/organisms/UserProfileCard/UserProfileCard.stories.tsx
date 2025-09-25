import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { UserProfileCard } from './UserProfileCard';

const meta: Meta<typeof UserProfileCard> = {
  title: 'Organisms/UserProfileCard',
  component: UserProfileCard,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof UserProfileCard>;

export const Interactive: Story = {
  render: () => {
    const [imageUrl, setImageUrl] = useState('https://via.placeholder.com/120');

    const handleImageChange = (file: File) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setImageUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    };

    return (
      <UserProfileCard
        name="山田 太郎"
        email="taro.yamada@example.com"
        imageUrl={imageUrl}
        onImageChange={handleImageChange}
      />
    );
  },
};
