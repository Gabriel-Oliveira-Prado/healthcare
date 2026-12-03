import { useEffect, type ReactNode } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { getLoginRedirect, setLoginRedirect } from '../router'
import type { PortalSection } from '../pages/Portal'

export function ProtectedRoute({ route, children }: { route: PortalSection; children: ReactNode }) {
  const { user, loading, refresh } = useAuth()
  const navigate = useNavigate()

  useEffect(() => refresh(), [route, refresh])

  useEffect(() => {
    if (loading) return
    if (user) {
      setLoginRedirect(null)
      return
    }
    setLoginRedirect(route)
    navigate('/login', { replace: true })
  }, [loading, user, route, navigate])

  if (loading || !user) return null
  return <>{children}</>
}

export function PublicOnlyRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()

  if (loading) return null
  if (user) return <Navigate to={`/${getLoginRedirect() ?? 'inicio'}`} replace />
  return <>{children}</>
}
