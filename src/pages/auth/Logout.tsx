import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../../components/AuthLayout'
import { useAuth } from '../../auth/AuthContext'
import { setLoginRedirect } from '../../router'

export default function Logout() {
  const { logout } = useAuth()
  const [status, setStatus] = useState<'pending' | 'done' | 'error'>('pending')
  useEffect(() => { setLoginRedirect(null); void logout().then(() => setStatus('done')).catch(() => setStatus('error')) }, [logout])
  return <AuthLayout eyebrow="ATÉ LOGO" title={status === 'pending' ? 'Saindo da sua conta...' : 'Você saiu da sua conta'} description={status === 'done' ? 'Sua sessão foi encerrada neste navegador.' : 'O acesso ao portal foi removido deste navegador.'}>
    {status === 'error' && <div className="alert alert-warning" role="alert">Não foi possível confirmar o encerramento no servidor. Tente novamente quando a conexão voltar.</div>}
    {status !== 'pending' && <Link className="btn btn-accent w-100" to="/login">Voltar para o login</Link>}
  </AuthLayout>
}
