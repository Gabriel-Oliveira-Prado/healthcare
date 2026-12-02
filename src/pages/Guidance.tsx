import ServiceTopics from '../components/ServiceTopics'

const topics = [
  {
    title: 'Primeiros socorros',
    description: 'Conheça os locais de atendimento da sua região e saiba onde buscar ajuda.',
    icon: 'bi-bandaid',
    tone: 'green',
    href: '#/unidades',
    action: 'Encontrar atendimento',
  },
  {
    title: 'Saúde mental',
    description: 'Explore os materiais sobre bem-estar emocional e acolhimento na biblioteca de saúde.',
    icon: 'bi-chat-heart',
    tone: 'purple',
    href: '#/conteudos',
    action: 'Consultar a biblioteca',
  },
]

export default function Guidance() {
  return (
    <ServiceTopics
      title="Orientações de Saúde"
      intro="Encontre orientação para o dia a dia e caminhos para buscar atendimento."
      topics={topics}
    />
  )
}
