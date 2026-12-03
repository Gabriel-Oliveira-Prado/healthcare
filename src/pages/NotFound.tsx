import { Link } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'

export default function NotFound() {
  return (
    <AuthLayout
      eyebrow="PÁGINA NÃO ENCONTRADA"
      title="Ops! Essa página não existe."
      description="O endereço que você tentou acessar não corresponde a uma página do Healthcare."
    >
      <Link className="btn btn-accent w-100" to="/login">Voltar para o início</Link>
    </AuthLayout>
  )
}
