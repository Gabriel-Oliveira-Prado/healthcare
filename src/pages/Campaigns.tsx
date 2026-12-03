import { useState } from 'react'
import ServiceTopics from '../components/ServiceTopics'

const filters = ['Todas', 'Vacinação', 'Prevenção'] as const
const campaigns = [
  {
    category: 'Vacinação',
    title: 'Dia da caderneta',
    description: 'Uma ação de vacinação para conversar sobre o histórico de doses da família.',
    detail: 'Na atividade simulada, a equipe recebe moradores para conversar sobre a caderneta. Para saber quais ações acontecem de verdade, consulte a sua unidade.',
    icon: 'bi-bandaid',
    tone: 'green',
    href: '#/unidades',
    action: 'Localizar uma unidade',
  },
  {
    category: 'Prevenção',
    title: 'Roda de conversa sobre prevenção',
    description: 'Um encontro para compartilhar dúvidas sobre os cuidados do dia a dia.',
    detail: 'O encontro demonstrativo começa com perguntas da comunidade e termina com uma visita guiada aos materiais da biblioteca do portal.',
    icon: 'bi-chat-heart',
    tone: 'coral',
    href: '#/conteudos',
    action: 'Ver conteúdos de saúde',
  },
]

export default function Campaigns() {
  const [filter, setFilter] = useState<typeof filters[number]>('Todas')
  const visible = campaigns.filter(item => filter === 'Todas' || item.category === filter)
  return (
    <ServiceTopics
      title="Campanhas e avisos"
      intro="Explore exemplos de ações comunitárias de vacinação e prevenção para a demonstração do portal."
      topics={visible}
    >
      <div className="units-filters mb-4" role="group" aria-label="Filtrar campanhas">
        {filters.map(item => <button type="button" key={item} aria-pressed={filter === item}
          className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)}>{item}</button>)}
      </div>
    </ServiceTopics>
  )
}
