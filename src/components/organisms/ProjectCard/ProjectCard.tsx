import React from 'react'
import dayjs from 'dayjs'
import styles from "./style.module.css";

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
  project: Project
}

const ProjectCard: React.FC<Props> = ({ project }) => {
  const projectTypeLabel = project.type === 'single' ? '単発案件' : 'レベニューシェア'

  const priceRangeLabel = (() => {
    if (project.type === 'revenue_share') return 'レベニューシェア'
    if (project.min_price && project.max_price) {
      return `${project.min_price.toLocaleString()}円 〜 ${project.max_price.toLocaleString()}円`
    } else if (project.min_price) {
      return `${project.min_price.toLocaleString()}円〜`
    } else if (project.max_price) {
      return `〜${project.max_price.toLocaleString()}円`
    }
    return '価格未設定'
  })()

  const formattedDate = project.created_at
    ? new Date(project.created_at).toLocaleDateString('ja-JP', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : ''

  const isExpired =
    project.status === 'closed' ||
    (project.application_deadline && dayjs(project.application_deadline).isBefore(dayjs()))

  return (
    <div className={`${styles['p-card']} ${isExpired ? styles['p-card--expired'] : ''}`}>
  <div className={styles['p-card__header']}>
    <span
      className={`${styles['p-card__type-badge']} ${
        project.type === 'revenue_share' ? styles['p-card__type-badge--revenue'] : ''
      }`}
    >
      {projectTypeLabel}
    </span>

    {isExpired && <span className={styles['p-card__badge--expired']}>募集終了</span>}

    <span className={styles['p-card__date']}>{formattedDate}</span>
  </div>

  <h3 className={styles['p-card__title']}>{project.title}</h3>

  <div className={styles['p-card__price']}>
    <span className={styles['p-card__price-label']}>報酬:</span>
    <span className={styles['p-card__price-value']}>{priceRangeLabel}</span>
  </div>

  <p className={styles['p-card__desc']}>{project.description}</p>

  <div className={styles['p-card__footer']}>
    <div className={styles['p-card__user']}>
      <div className={styles['p-card__user-avatar']}>
        {project.user.avatar ? (
          <img src={project.user.avatar} alt={project.user.name} />
        ) : (
          <div className={styles['p-card__user-avatar-placeholder']}>
            {project.user.name?.charAt(0) || '?'}
          </div>
        )}
      </div>
      <span className={styles['p-card__user-name']}>{project.user.name}</span>
    </div>
  </div>
</div>

  )
}

export default ProjectCard
