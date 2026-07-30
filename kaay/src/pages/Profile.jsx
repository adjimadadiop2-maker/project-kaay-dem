import React, { useState } from 'react'
import api from '../api/axios.js'
import { useAuth } from '../context/AuthContext.jsx'
import StatusBadge from '../components/StatusBadge.jsx'

export default function Profile() {
  const { user, refreshProfile } = useAuth()
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '', campus: user?.campus || '' })
  const [message, setMessage] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)
    try {
      await api.put('/me', form)
      await refreshProfile()
      setMessage("Profil mis à jour avec succès.")
    } finally {
      setLoading(false)
    }
  }

  if (!user) return null

  return (
    <div className="mx-auto max-w-md px-6 py-12">
      <h1 className="text-3xl font-bold">Mon profil</h1>

      {user.driver_profile?.status && (
        <div className="mt-4 flex items-center gap-2">
          <span className="text-sm text-route-night/60">Statut conducteur :</span>
          <StatusBadge status={user.driver_profile.status} />
        </div>
      )}

      {message && <p className="mt-4 rounded-lg bg-route-teal/10 px-4 py-2 text-sm text-route-teal">{message}</p>}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="text-sm font-medium">Nom</label>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 w-full rounded-lg border border-route-night/20 px-3 py-2" />
        </div>
        <div>
          <label className="text-sm font-medium">Téléphone</label>
          <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-1 w-full rounded-lg border border-route-night/20 px-3 py-2" />
        </div>
        <div>
          <label className="text-sm font-medium">Campus</label>
          <select value={form.campus} onChange={(e) => setForm({ ...form, campus: e.target.value })} className="mt-1 w-full rounded-lg border border-route-night/20 px-3 py-2">
            <option>Dakar</option>
            <option>Rufisque</option>
            <option>Diamniadio</option>
          </select>
        </div>
        <button disabled={loading} className="w-full rounded-lg bg-route-ochre py-2.5 font-semibold text-white disabled:opacity-50">
          {loading ? 'Enregistrement...' : 'Enregistrer'}
        </button>
      </form>
    </div>
  )
}
