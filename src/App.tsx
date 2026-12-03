import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './auth/AuthContext'
import { PublicOnlyRoute, ProtectedRoute } from './components/RouteGuards'
import Portal, { type PortalSection } from './pages/Portal'
import ForgotPassword from './pages/auth/ForgotPassword'
import Login from './pages/auth/Login'
import Logout from './pages/auth/Logout'
import Register from './pages/auth/Register'
import NotFound from './pages/NotFound'

const portalSections: PortalSection[] = [
  'inicio',
  'agendamentos',
  'campanhas',
  'unidades',
  'orientacoes',
  'conteudos',
]

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<PublicOnlyRoute><Login /></PublicOnlyRoute>} />
      <Route path="/register" element={<PublicOnlyRoute><Register /></PublicOnlyRoute>} />
      <Route path="/forgot" element={<PublicOnlyRoute><ForgotPassword /></PublicOnlyRoute>} />
      <Route path="/logout" element={<Logout />} />
      {portalSections.map((section) => (
        <Route
          key={section}
          path={`/${section}`}
          element={<ProtectedRoute route={section}><Portal page={section} /></ProtectedRoute>}
        />
      ))}
      <Route path="/dashboard" element={<Navigate to="/inicio" replace />} />
      <Route path="/crm" element={<Navigate to="/inicio" replace />} />
      <Route path="/portal" element={<Navigate to="/inicio" replace />} />
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default function App() {
  return (
    <HashRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </HashRouter>
  )
}
