import type { Meta, StoryObj } from '@storybook/react';
import { useArgs } from 'storybook/internal/preview-api';
import { TabList } from './TabList';

const meta: Meta<typeof TabList> = {
  title: 'Molecules/TabList',
  component: TabList,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof TabList>;

const Template = (args) => {
  const [_, updateArgs] = useArgs();

  const handleTabClick = (tabId: string) => {
    updateArgs({ activeTab: tabId });
  };

  return (
    <TabList
      {...args}
      onTabClick={handleTabClick}
    />
  );
};

export const Interactive: Story = {
  render: Template,
  args: {
    tabs: [
      { id: 'tab1', label: 'タブ1' },
      { id: 'tab2', label: 'タブ2' },
      { id: 'tab3', label: 'タブ3' },
    ],
    activeTab: 'tab1',
  },
};
