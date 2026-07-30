import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

// Garde de rôle : role = "driver" ou "admin"
export default function RoleRoute({ role }) {
  const { user, isDriver, isAdmin } = useAuth()

  if (!user) return <Navigate to="/connexion" replace />

  const allowed = role === 'admin' ? isAdmin : role === 'driver' ? isDriver : true

  if (!allowed) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}
