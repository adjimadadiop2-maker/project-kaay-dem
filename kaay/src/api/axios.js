import axios from 'axios'

// Instance Axios centralisée : URL de base + injection automatique du token Sanctum
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1',
  headers: { Accept: 'application/json' },
})

// Intercepteur de requête : ajoute le Bearer token stocké après connexion
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('kaaydem_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Intercepteur de réponse : déconnexion automatique si le token est invalide/expiré (401)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('kaaydem_token')
      localStorage.removeItem('kaaydem_user')
      if (!window.location.pathname.startsWith('/connexion')) {
        window.location.href = '/connexion'
      }
    }
    return Promise.reject(error)
  }
)

export default api
