import type { Meta, StoryObj } from '@storybook/react'
import ProjectListTemplate from './ProjectListTemplate'

type Project = {
  id: number
  title: string
  type: 'single' | 'revenue_share'
  status: string
  min_price?: number
  max_price?: number
  description: string
  user: {
    id: number
    name: string
    avatar?: string
  }
  application_deadline?: string
  created_at: string
}

const meta: Meta<typeof ProjectListTemplate> = {
  title: 'Templates/ProjectListTemplate',
  component: ProjectListTemplate,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof ProjectListTemplate>

const sampleProjects: Project[] = [
  {
    id: 1,
    title: 'React 開発案件',
    type: 'single',
    status: 'open',
    min_price: 100000,
    max_price: 200000,
    description: 'React を使ったフロントエンド開発の短期案件です。',
    user: { id: 1, name: '田中太郎' },
    application_deadline: '2025-12-31',
    created_at: '2025-07-21',
  },
  {
    id: 2,
    title: 'レベニューシェアアプリ開発',
    type: 'revenue_share',
    status: 'open',
    description: '一緒にアプリを作り、収益をシェアしませんか？',
    user: { id: 2, name: '佐藤花子', avatar: 'https://placehold.jp/150x150.png' },
    application_deadline: '2025-11-30',
    created_at: '2025-07-20',
  },
  {
    id: 3,
    title: 'デザインリニューアル',
    type: 'single',
    status: 'closed',
    min_price: 50000,
    description: '既存サイトのデザインを改善する案件です。',
    user: { id: 3, name: '鈴木一郎' },
    application_deadline: '2024-01-01',
    created_at: '2024-12-31',
  },
  {
    id: 3,
    title: 'デザインリニューアル',
    type: 'single',
    status: 'closed',
    min_price: 50000,
    description: '既存サイトのデザインを改善する案件です。',
    user: { id: 3, name: '鈴木一郎' },
    application_deadline: '2024-01-01',
    created_at: '2024-12-31',
  },
  {
    id: 3,
    title: 'デザインリニューアル',
    type: 'single',
    status: 'closed',
    min_price: 50000,
    description: '既存サイトのデザインを改善する案件です。',
    user: { id: 3, name: '鈴木一郎' },
    application_deadline: '2024-01-01',
    created_at: '2024-12-31',
  },
]

export const Default: Story = {
  args: {
    projects: sampleProjects,
  },
}
