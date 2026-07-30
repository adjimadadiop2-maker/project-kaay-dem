import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setErrors({})
    setServerError(null)
    try {
      await login(form.email, form.password)
      navigate(location.state?.from?.pathname || '/')
    } catch (err) {
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors || {})
      } else {
        setServerError(err.response?.data?.message || "Une erreur est survenue.")
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-md px-6 py-16">
      <h1 className="text-3xl font-bold">Connexion</h1>
      <p className="mt-1 text-route-night/60">Retrouvez vos trajets et réservations.</p>

      {serverError && (
        <p className="mt-4 rounded-lg bg-route-clay/10 px-4 py-2 text-sm text-route-clay">{serverError}</p>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="text-sm font-medium">Email</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="mt-1 w-full rounded-lg border border-route-night/20 px-3 py-2"
          />
          {errors.email && <p className="mt-1 text-sm text-route-clay">{errors.email[0]}</p>}
        </div>

        <div>
          <label className="text-sm font-medium">Mot de passe</label>
          <input
            type="password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="mt-1 w-full rounded-lg border border-route-night/20 px-3 py-2"
          />
          {errors.password && <p className="mt-1 text-sm text-route-clay">{errors.password[0]}</p>}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-route-ochre py-2.5 font-semibold text-white disabled:opacity-50"
        >
          {loading ? 'Connexion...' : 'Se connecter'}
        </button>
      </form>

      <p className="mt-6 text-sm text-route-night/60">
        Pas encore de compte ? <Link to="/inscription" className="font-semibold text-route-teal">Inscrivez-vous</Link>
      </p>
    </div>
  )
}
