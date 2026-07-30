import { createContext, useContext, useEffect, useState } from 'react'
import api from '../api/axios'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('kaaydem_user')
    return stored ? JSON.parse(stored) : null
  })
  const [loading, setLoading] = useState(false)

  const persistSession = (userData, token) => {
    localStorage.setItem('kaaydem_token', token)
    localStorage.setItem('kaaydem_user', JSON.stringify(userData))
    setUser(userData)
  }

  const login = async (email, password) => {
    const { data } = await api.post('/login', { email, password })
    persistSession(data.user, data.token)
    return data.user
  }

  const register = async (payload) => {
    const { data } = await api.post('/register', payload)
    persistSession(data.user, data.token)
    return data.user
  }

  const logout = async () => {
    try {
      await api.post('/logout')
    } finally {
      localStorage.removeItem('kaaydem_token')
      localStorage.removeItem('kaaydem_user')
      setUser(null)
    }
  }

  // Rafraîchit le profil (utile après validation conducteur ou modification du profil)
  const refreshProfile = async () => {
    setLoading(true)
    try {
      const { data } = await api.get('/me')
      const updated = data.data ?? data
      localStorage.setItem('kaaydem_user', JSON.stringify(updated))
      setUser(updated)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (localStorage.getItem('kaaydem_token') && !user) {
      refreshProfile().catch(() => {})
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const isDriver = user?.driver_profile?.status === 'approved'
  const isAdmin = !!user?.is_admin

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshProfile, isDriver, isAdmin }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth doit être utilisé à l’intérieur de <AuthProvider>')
  return ctx
}
