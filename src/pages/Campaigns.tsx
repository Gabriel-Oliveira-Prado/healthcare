import ServiceTopics from '../components/ServiceTopics'

const campaigns = [
  {
    title: 'Campanhas de vacinação',
    description: 'Encontre uma unidade próxima e consulte a equipe sobre vacinas, datas e horários.',
    icon: 'bi-bandaid',
    tone: 'green',
    href: '#/unidades',
    action: 'Localizar uma unidade',
  },
  {
    title: 'Ações de prevenção',
    description: 'Consulte os materiais sobre prevenção de doenças e cuidados que fazem parte da rotina.',
    icon: 'bi-shield-check',
    tone: 'coral',
    href: '#/conteudos',
    action: 'Ver conteúdos de saúde',
  },
]

export default function Campaigns() {
  return (
    <ServiceTopics
      title="Campanhas e avisos"
      intro="Vacinação e prevenção nos serviços de saúde da sua região."
      topics={campaigns}
    />
  )
}
