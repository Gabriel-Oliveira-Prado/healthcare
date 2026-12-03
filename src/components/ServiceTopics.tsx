import type { ReactNode } from 'react'
import './service-topics.css'

type Topic = {
  title: string
  description: string
  icon: string
  tone: string
  href: string
  detail?: string
  action: string
}

export default function ServiceTopics({ title, intro, topics, children }: {
  title: string
  intro: string
  children?: ReactNode
  topics: Topic[]
}) {
  return (
    <div className="service-directory">
      <header className="directory-heading">
        <h1>{title}</h1>
        <p>{intro}</p>
      </header>
      {children}
      <div className="feature-list">
        {topics.map(topic => (
          <article className={`feature-story tone-${topic.tone}`} key={topic.title}>
            <i className={`bi ${topic.icon} free-icon`} aria-hidden="true" />
            <h2>{topic.title}</h2>
            <p>{topic.description}</p>
            {topic.detail && <details className="mb-3"><summary>Sobre a ação</summary><p className="my-2">{topic.detail}</p></details>}
            <a href={topic.href}>
              {topic.action} <i className="bi bi-arrow-right" aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </div>
  )
}
