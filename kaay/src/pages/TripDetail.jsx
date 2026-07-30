import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../api/axios.js'
import StatusBadge from '../components/StatusBadge.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function TripDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [trip, setTrip] = useState(null)
  const [seats, setSeats] = useState(1)
  const [message, setMessage] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetchTrip = () => api.get(`/trips/${id}`).then(({ data }) => setTrip(data.data))

  useEffect(() => { fetchTrip() }, [id])

  const handleReserve = async (e) => {
    e.preventDefault()
    if (!user) return navigate('/connexion')

    setLoading(true)
    setError(null)
    setMessage(null)
    try {
      await api.post(`/trips/${id}/reservations`, { seats_count: seats })
      setMessage("Votre demande de réservation a été envoyée au conducteur.")
      fetchTrip()
    } catch (err) {
      setError(err.response?.data?.message || "Impossible de réserver ce trajet.")
    } finally {
      setLoading(false)
    }
  }

  if (!trip) return <div className="mx-auto max-w-3xl px-6 py-16">Chargement...</div>

  const isOwnTrip = user?.id === trip.driver?.id

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <div className="rounded-2xl border border-route-night/10 bg-white p-8">
        <div className="flex items-start justify-between">
          <h1 className="font-display text-2xl font-bold">
            {trip.departure_city} <span className="text-route-ochre">→</span> {trip.arrival_city}
          </h1>
          <StatusBadge status={trip.status} />
        </div>

        <p className="mt-2 text-route-night/60">
          {new Date(trip.departure_datetime).toLocaleString('fr-FR', { dateStyle: 'full', timeStyle: 'short' })}
        </p>

        {trip.stops?.length > 0 && (
          <p className="mt-2 text-sm text-route-night/60">Arrêts : {trip.stops.join(', ')}</p>
        )}

        <div className="mt-6 grid grid-cols-3 gap-4 rounded-xl bg-route-sand p-4 text-center">
          <div>
            <p className="text-xs text-route-night/50">Prix / place</p>
            <p className="font-display text-xl font-bold text-route-ochre">{trip.price_per_seat} FCFA</p>
          </div>
          <div>
            <p className="text-xs text-route-night/50">Places restantes</p>
            <p className="font-display text-xl font-bold">{trip.available_seats} / {trip.total_seats}</p>
          </div>
          <div>
            <p className="text-xs text-route-night/50">Conducteur</p>
            <p className="font-display text-xl font-bold">{trip.driver?.name}{trip.driver?.average_rating > 0 && ` · ★${trip.driver.average_rating}`}</p>
          </div>
        </div>

        {!isOwnTrip && trip.status === 'scheduled' && trip.available_seats > 0 && (
          <form onSubmit={handleReserve} className="mt-8 flex items-end gap-4">
            <div>
              <label className="text-sm font-medium">Nombre de places</label>
              <input
                type="number"
                min={1}
                max={trip.available_seats}
                value={seats}
                onChange={(e) => setSeats(Number(e.target.value))}
                className="mt-1 w-24 rounded-lg border border-route-night/20 px-3 py-2"
              />
            </div>
            <button disabled={loading} className="rounded-lg bg-route-ochre px-6 py-2 font-semibold text-white disabled:opacity-50">
              {loading ? 'Réservation...' : 'Réserver'}
            </button>
          </form>
        )}

        {trip.available_seats === 0 && <p className="mt-6 text-route-clay">Ce trajet est complet.</p>}

        {message && <p className="mt-4 rounded-lg bg-route-teal/10 px-4 py-2 text-sm text-route-teal">{message}</p>}
        {error && <p className="mt-4 rounded-lg bg-route-clay/10 px-4 py-2 text-sm text-route-clay">{error}</p>}
      </div>
    </div>
  )
}
