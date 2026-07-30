import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '', email: '', password: '', password_confirmation: '', phone: '', campus: 'Diamniadio',
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState(null)

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setErrors({})
    setServerError(null)
    try {
      await register(form)
      navigate('/')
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
      <h1 className="text-3xl font-bold">Créer un compte</h1>
      <p className="mt-1 text-route-night/60">Rejoignez la communauté étudiante Kaay Dem.</p>

      {serverError && (
        <p className="mt-4 rounded-lg bg-route-clay/10 px-4 py-2 text-sm text-route-clay">{serverError}</p>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="text-sm font-medium">Nom complet</label>
          <input required value={form.name} onChange={update('name')} className="mt-1 w-full rounded-lg border border-route-night/20 px-3 py-2" />
          {errors.name && <p className="mt-1 text-sm text-route-clay">{errors.name[0]}</p>}
        </div>

        <div>
          <label className="text-sm font-medium">Email</label>
          <input type="email" required value={form.email} onChange={update('email')} className="mt-1 w-full rounded-lg border border-route-night/20 px-3 py-2" />
          {errors.email && <p className="mt-1 text-sm text-route-clay">{errors.email[0]}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">Téléphone</label>
            <input value={form.phone} onChange={update('phone')} className="mt-1 w-full rounded-lg border border-route-night/20 px-3 py-2" />
          </div>
          <div>
            <label className="text-sm font-medium">Campus</label>
            <select value={form.campus} onChange={update('campus')} className="mt-1 w-full rounded-lg border border-route-night/20 px-3 py-2">
              <option>Dakar</option>
              <option>Rufisque</option>
              <option>Diamniadio</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-sm font-medium">Mot de passe</label>
          <input type="password" required value={form.password} onChange={update('password')} className="mt-1 w-full rounded-lg border border-route-night/20 px-3 py-2" />
          {errors.password && <p className="mt-1 text-sm text-route-clay">{errors.password[0]}</p>}
        </div>

        <div>
          <label className="text-sm font-medium">Confirmer le mot de passe</label>
          <input type="password" required value={form.password_confirmation} onChange={update('password_confirmation')} className="mt-1 w-full rounded-lg border border-route-night/20 px-3 py-2" />
        </div>

        <button type="submit" disabled={loading} className="w-full rounded-lg bg-route-ochre py-2.5 font-semibold text-white disabled:opacity-50">
          {loading ? 'Création...' : 'Créer mon compte'}
        </button>
      </form>

      <p className="mt-6 text-sm text-route-night/60">
        Déjà un compte ? <Link to="/connexion" className="font-semibold text-route-teal">Connectez-vous</Link>
      </p>
    </div>
  )
}
