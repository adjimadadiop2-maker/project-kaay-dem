import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

// Garde d'authentification : redirige vers /connexion si non connecté
export default function ProtectedRoute() {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) {
    return <Navigate to="/connexion" state={{ from: location }} replace />
  }

  return <Outlet />
}
