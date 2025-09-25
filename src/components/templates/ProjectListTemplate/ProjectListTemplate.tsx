import React from 'react'
import ProjectCard from '../../organisms/ProjectCard/ProjectCard'
import styles from './style.module.css'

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

type Props = {
  projects: Project[]
}

const ProjectListTemplate: React.FC<Props> = ({ projects }) => {
  return (
    <div className={styles['project-list']}>
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  )
}

export default ProjectListTemplate
