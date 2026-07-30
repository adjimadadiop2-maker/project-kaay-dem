import React, { useEffect, useState } from 'react'
import api from '../api/axios.js'
import StatusBadge from '../components/StatusBadge.jsx'

const emptyForm = { departure_city: '', arrival_city: '', departure_datetime: '', total_seats: 3, price_per_seat: 1000 }

export default function DriverDashboard() {
  const [trips, setTrips] = useState([])
  const [reservations, setReservations] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [showForm, setShowForm] = useState(false)

  const fetchData = () => {
    api.get('/reservations').then(({ data }) => setReservations(data.data))
  }

  const fetchMyTrips = () => {
    // Note : /trips ne renvoie que les trajets "scheduled" publics ; ici on filtre côté client
    // les réservations pour reconstituer "mes trajets" en environnement de démonstration.
    api.get('/reservations').then(({ data }) => {
      const tripsMap = new Map()
      data.data.forEach((r) => { if (r.trip) tripsMap.set(r.trip.id, r.trip) })
      setTrips(Array.from(tripsMap.values()))
    })
  }

  useEffect(() => { fetchData(); fetchMyTrips() }, [])

  const handleCreateTrip = async (e) => {
    e.preventDefault()
    setErrors({})
    try {
      await api.post('/trips', form)
      setForm(emptyForm)
      setShowForm(false)
      fetchMyTrips()
    } catch (err) {
      if (err.response?.status === 422) setErrors(err.response.data.errors || {})
    }
  }

  const respond = async (id, action) => {
    await api.patch(`/reservations/${id}/${action}`)
    fetchData()
  }

  const closeTrip = async (tripId) => {
    await api.patch(`/trips/${tripId}/close`)
    fetchMyTrips()
    fetchData()
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Tableau de bord conducteur</h1>
        <button onClick={() => setShowForm(!showForm)} className="rounded-lg bg-route-ochre px-4 py-2 font-semibold text-white">
          {showForm ? 'Annuler' : '+ Publier un trajet'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreateTrip} className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-route-night/10 bg-white p-6">
          <div>
            <label className="text-sm font-medium">Ville de départ</label>
            <input required value={form.departure_city} onChange={(e) => setForm({ ...form, departure_city: e.target.value })} className="mt-1 w-full rounded-lg border border-route-night/20 px-3 py-2" />
            {errors.departure_city && <p className="mt-1 text-sm text-route-clay">{errors.departure_city[0]}</p>}
          </div>
          <div>
            <label className="text-sm font-medium">Ville d'arrivée</label>
            <input required value={form.arrival_city} onChange={(e) => setForm({ ...form, arrival_city: e.target.value })} className="mt-1 w-full rounded-lg border border-route-night/20 px-3 py-2" />
            {errors.arrival_city && <p className="mt-1 text-sm text-route-clay">{errors.arrival_city[0]}</p>}
          </div>
          <div>
            <label className="text-sm font-medium">Date et heure de départ</label>
            <input type="datetime-local" required value={form.departure_datetime} onChange={(e) => setForm({ ...form, departure_datetime: e.target.value })} className="mt-1 w-full rounded-lg border border-route-night/20 px-3 py-2" />
            {errors.departure_datetime && <p className="mt-1 text-sm text-route-clay">{errors.departure_datetime[0]}</p>}
          </div>
          <div>
            <label className="text-sm font-medium">Places totales</label>
            <input type="number" min={1} max={8} value={form.total_seats} onChange={(e) => setForm({ ...form, total_seats: Number(e.target.value) })} className="mt-1 w-full rounded-lg border border-route-night/20 px-3 py-2" />
          </div>
          <div>
            <label className="text-sm font-medium">Prix par place (FCFA)</label>
            <input type="number" min={0} value={form.price_per_seat} onChange={(e) => setForm({ ...form, price_per_seat: Number(e.target.value) })} className="mt-1 w-full rounded-lg border border-route-night/20 px-3 py-2" />
          </div>
          <div className="col-span-2">
            <button className="w-full rounded-lg bg-route-teal py-2.5 font-semibold text-white">Publier le trajet</button>
          </div>
        </form>
      )}

      <section className="mt-10">
        <h2 className="text-xl font-bold">Mes trajets</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {trips.map((trip) => (
            <div key={trip.id} className="rounded-2xl border border-route-night/10 bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="font-semibold">{trip.departure_city} → {trip.arrival_city}</p>
                <StatusBadge status={trip.status} />
              </div>
              <p className="mt-1 text-sm text-route-night/60">{new Date(trip.departure_datetime).toLocaleString('fr-FR')}</p>
              <p className="mt-1 text-sm text-route-night/60">{trip.available_seats}/{trip.total_seats} places restantes</p>
              {trip.status === 'scheduled' && (
                <button onClick={() => closeTrip(trip.id)} className="mt-3 rounded-lg bg-route-night px-3 py-1.5 text-sm font-semibold text-white">
                  Clôturer le trajet
                </button>
              )}
            </div>
          ))}
          {trips.length === 0 && <p className="text-route-night/50">Vous n'avez pas encore publié de trajet.</p>}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold">Réservations reçues</h2>
        <div className="mt-4 space-y-3">
          {reservations.map((r) => (
            <div key={r.id} className="flex items-center justify-between rounded-xl border border-route-night/10 bg-white p-4">
              <div>
                <p className="font-medium">{r.passenger?.name} — {r.seats_count} place(s)</p>
                <p className="text-sm text-route-night/60">{r.trip?.departure_city} → {r.trip?.arrival_city}</p>
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge status={r.status} />
                {r.status === 'pending' && (
                  <>
                    <button onClick={() => respond(r.id, 'accept')} className="rounded-lg bg-route-teal px-3 py-1.5 text-sm font-semibold text-white">Accepter</button>
                    <button onClick={() => respond(r.id, 'refuse')} className="rounded-lg bg-route-clay px-3 py-1.5 text-sm font-semibold text-white">Refuser</button>
                  </>
                )}
              </div>
            </div>
          ))}
          {reservations.length === 0 && <p className="text-route-night/50">Aucune réservation reçue pour le moment.</p>}
        </div>
      </section>
    </div>
  )
}
