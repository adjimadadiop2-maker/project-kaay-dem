import React, { useEffect, useState } from 'react'
import api from '../api/axios.js'
import StatusBadge from '../components/StatusBadge.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function PassengerDashboard() {
  const { user } = useAuth()
  const [reservations, setReservations] = useState([])
  const [reviewForm, setReviewForm] = useState({}) // { [reservationId]: { rating, comment } }
  const [message, setMessage] = useState(null)

  const fetchReservations = () => {
    api.get('/reservations').then(({ data }) => {
      setReservations(data.data.filter((r) => r.passenger?.id === user.id))
    })
  }

  useEffect(() => { fetchReservations() }, [])

  const cancel = async (id) => {
    await api.patch(`/reservations/${id}/cancel`)
    fetchReservations()
  }

  const submitReview = async (id) => {
    const payload = reviewForm[id] || { rating: 5, comment: '' }
    await api.post(`/reservations/${id}/review`, payload)
    setMessage("Merci pour votre avis !")
    fetchReservations()
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="text-3xl font-bold">Mes réservations</h1>

      {message && <p className="mt-4 rounded-lg bg-route-teal/10 px-4 py-2 text-sm text-route-teal">{message}</p>}

      <div className="mt-6 space-y-4">
        {reservations.map((r) => (
          <div key={r.id} className="rounded-2xl border border-route-night/10 bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="font-semibold">{r.trip?.departure_city} → {r.trip?.arrival_city}</p>
              <StatusBadge status={r.status} />
            </div>
            <p className="mt-1 text-sm text-route-night/60">
              {r.trip && new Date(r.trip.departure_datetime).toLocaleString('fr-FR')} · {r.seats_count} place(s)
            </p>
            <p className="mt-1 text-sm text-route-night/60">Conducteur : {r.trip?.driver?.name}</p>

            {(r.status === 'pending' || r.status === 'confirmed') && (
              <button onClick={() => cancel(r.id)} className="mt-3 rounded-lg bg-route-clay px-3 py-1.5 text-sm font-semibold text-white">
                Annuler
              </button>
            )}

            {r.status === 'completed' && !r.review && (
              <div className="mt-4 rounded-xl bg-route-sand p-4">
                <p className="text-sm font-medium">Noter le conducteur</p>
                <div className="mt-2 flex items-center gap-3">
                  <select
                    value={reviewForm[r.id]?.rating || 5}
                    onChange={(e) => setReviewForm({ ...reviewForm, [r.id]: { ...reviewForm[r.id], rating: Number(e.target.value) } })}
                    className="rounded-lg border border-route-night/20 px-2 py-1"
                  >
                    {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{'★'.repeat(n)}</option>)}
                  </select>
                  <input
                    placeholder="Commentaire (optionnel)"
                    value={reviewForm[r.id]?.comment || ''}
                    onChange={(e) => setReviewForm({ ...reviewForm, [r.id]: { ...reviewForm[r.id], comment: e.target.value } })}
                    className="flex-1 rounded-lg border border-route-night/20 px-3 py-1"
                  />
                  <button onClick={() => submitReview(r.id)} className="rounded-lg bg-route-ochre px-4 py-1.5 text-sm font-semibold text-white">
                    Envoyer
                  </button>
                </div>
              </div>
            )}

            {r.review && (
              <p className="mt-3 text-sm text-route-night/60">Votre avis : {'★'.repeat(r.review.rating)} {r.review.comment}</p>
            )}
          </div>
        ))}
        {reservations.length === 0 && <p className="text-route-night/50">Vous n'avez pas encore de réservation.</p>}
      </div>
    </div>
  )
}
