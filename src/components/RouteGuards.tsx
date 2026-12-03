import { useEffect, type ReactNode } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { setLoginRedirect, takeLoginRedirect } from '../router'
import type { PortalSection } from '../pages/Portal'

export function ProtectedRoute({ route, children }: { route: PortalSection; children: ReactNode }) {
  const { user, loading } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (loading || user) return
    setLoginRedirect(route)
    navigate('/login', { replace: true })
  }, [loading, user, route, navigate])

  if (loading || !user) return null
  return <>{children}</>
}

export function PublicOnlyRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()
  const destination = user ? takeLoginRedirect() : null

  if (loading) return null
  if (user) return <Navigate to={destination ?? '/inicio'} replace />
  return <>{children}</>
}
