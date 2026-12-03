import type { PortalSection } from './pages/Portal'

// Mantém o destino solicitado antes do login para retornar à seção correta.
let loginRedirect: PortalSection | null = null

export const setLoginRedirect = (route: PortalSection | null) => {
  loginRedirect = route
}

export const getLoginRedirect = () => loginRedirect
