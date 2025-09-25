import type { Meta, StoryObj } from '@storybook/react'
import ProjectCard from './ProjectCard'

const meta: Meta<typeof ProjectCard> = {
  title: 'Organisms/ProjectCard',
  component: ProjectCard,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof ProjectCard>

const sampleProject = {
  id: 1,
  title: '新規Webアプリ開発',
  type: 'single',
  status: 'open',
  min_price: 100000,
  max_price: 300000,
  description: 'ReactとNode.jsを使ったWebアプリの開発案件です。短期集中型。',
  user: {
    id: 1,
    name: '田中太郎',
    avatar: '', // 空の場合は頭文字表示
  },
  application_deadline: '2099-12-31',
  created_at: '2025-07-20T10:00:00Z',
}

export const Default: Story = {
  args: {
    project: sampleProject,
  },
}

export const RevenueShare: Story = {
  args: {
    project: {
      ...sampleProject,
      type: 'revenue_share',
      min_price: undefined,
      max_price: undefined,
    },
  },
}

export const WithAvatar: Story = {
  args: {
    project: {
      ...sampleProject,
      user: {
        ...sampleProject.user,
        avatar: 'https://via.placeholder.com/150',
      },
    },
  },
}

export const Expired: Story = {
  args: {
    project: {
      ...sampleProject,
      status: 'closed',
      application_deadline: '2024-01-01',
    },
  },
}
