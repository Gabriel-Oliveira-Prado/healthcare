import { useState } from 'react'
import { healthCategories, type HealthCategoryId } from '../../data/healthContent'
import '../../components/service-topics.css'
import './health.css'

export default function HealthContent() {
  const [selectedId, setSelectedId] = useState<HealthCategoryId | null>(null)
  const category = healthCategories.find(item => item.id === selectedId)

  return (
    <div className="service-directory">
      {category && (
        <button className="reading-back" onClick={() => setSelectedId(null)}>
          <i className="bi bi-arrow-left" aria-hidden="true" /> Todos os conteúdos
        </button>
      )}
      <header className="directory-heading">
        {category && <i className={`bi ${category.icon} free-icon tone-${category.tone} reading-topic-symbol`} aria-hidden="true" />}
        <h1>{category?.title ?? 'Conteúdos de Saúde'}</h1>
        <p>{category?.description ?? 'Escolha um tema para consultar os materiais da biblioteca.'}</p>
      </header>

      {category ? (
        <>
          <div className="reading-articles">
            {category.articles.map(article => (
              <article key={article.id} className="reading-article">
                <small><i className="bi bi-clock" aria-hidden="true" /> {article.readingTime}</small>
                <h2 className="reading-title">{article.title}</h2>
                <p className="reading-description">{article.description}</p>
                <ul className="reading-tags" aria-label="Assuntos">
                  {article.tags.map(tag => <li key={tag}>{tag}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <section className="reading-related">
            <h2>Outros temas</h2>
            <div>
              {healthCategories.filter(item => item.id !== category.id).map(item => (
                <button key={item.id} onClick={() => setSelectedId(item.id)}>{item.title}</button>
              ))}
            </div>
          </section>
        </>
      ) : (
        <div className="reading-shelf">
          {healthCategories.map(item => (
            <button
              type="button"
              className={`reading-topic tone-${item.tone}`}
              key={item.id}
              onClick={() => setSelectedId(item.id)}
            >
              <i className={`bi ${item.icon} free-icon`} aria-hidden="true" />
              <span className="reading-topic-copy">
                <strong className="reading-title">{item.title}</strong>
                <span className="reading-description">{item.description}</span>
              </span>
              <i className="bi bi-arrow-right reading-arrow" aria-hidden="true" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
