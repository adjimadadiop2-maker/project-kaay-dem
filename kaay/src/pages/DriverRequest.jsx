import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function DriverRequest() {
  const { refreshProfile } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ license_number: '', vehicle_brand: '', vehicle_model: '', vehicle_plate: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setErrors({})
    try {
      await api.post('/driver-requests', form)
      await refreshProfile()
      setDone(true)
    } catch (err) {
      if (err.response?.status === 422) setErrors(err.response.data.errors || {})
    } finally {
      setLoading(false)
    }
  }

  if (done) {
    return (
      <div className="mx-auto max-w-md px-6 py-16 text-center">
        <h1 className="text-2xl font-bold">Demande envoyée !</h1>
        <p className="mt-2 text-route-night/60">
          Un administrateur va vérifier votre permis et votre véhicule. Vous pourrez publier des trajets dès validation.
        </p>
        <button onClick={() => navigate('/')} className="mt-6 rounded-lg bg-route-ochre px-6 py-2 font-semibold text-white">
          Retour à l'accueil
        </button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-md px-6 py-16">
      <h1 className="text-3xl font-bold">Devenir conducteur</h1>
      <p className="mt-1 text-route-night/60">Renseignez votre permis et votre véhicule pour validation par un admin.</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="text-sm font-medium">Numéro de permis</label>
          <input required value={form.license_number} onChange={update('license_number')} className="mt-1 w-full rounded-lg border border-route-night/20 px-3 py-2" />
          {errors.license_number && <p className="mt-1 text-sm text-route-clay">{errors.license_number[0]}</p>}
        </div>
        <div>
          <label className="text-sm font-medium">Marque du véhicule</label>
          <input required value={form.vehicle_brand} onChange={update('vehicle_brand')} className="mt-1 w-full rounded-lg border border-route-night/20 px-3 py-2" />
        </div>
        <div>
          <label className="text-sm font-medium">Modèle</label>
          <input required value={form.vehicle_model} onChange={update('vehicle_model')} className="mt-1 w-full rounded-lg border border-route-night/20 px-3 py-2" />
        </div>
        <div>
          <label className="text-sm font-medium">Immatriculation</label>
          <input required value={form.vehicle_plate} onChange={update('vehicle_plate')} className="mt-1 w-full rounded-lg border border-route-night/20 px-3 py-2" />
        </div>
        <button disabled={loading} className="w-full rounded-lg bg-route-ochre py-2.5 font-semibold text-white disabled:opacity-50">
          {loading ? 'Envoi...' : 'Envoyer ma demande'}
        </button>
      </form>
    </div>
  )
}
