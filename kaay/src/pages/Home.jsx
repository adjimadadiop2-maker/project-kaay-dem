import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api/axios.js'
import TripCard from '../components/TripCard.jsx'

export default function Home() {
  const [trips, setTrips] = useState([])
  const [search, setSearch] = useState({ departure_city: '', arrival_city: '', date: '' })
  const navigate = useNavigate()

  useEffect(() => {
    api.get('/trips', { params: { per_page: 6 } }).then(({ data }) => setTrips(data.data))
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    const params = new URLSearchParams(Object.entries(search).filter(([, v]) => v))
    navigate(`/recherche?${params.toString()}`)
  }

  return (
    <div>
      <section className="bg-route-night px-6 py-20 text-route-sand">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-display text-4xl font-bold md:text-5xl">
            Dakar, Rufisque, Diamniadio. <span className="text-route-ochre">Le même trajet, partagé.</span>
          </h1>
          <p className="mt-4 text-route-sand/80">
            Trouvez ou proposez un covoiturage entre étudiants, en quelques clics.
          </p>

          <form onSubmit={handleSearch} className="mt-8 flex flex-col gap-3 rounded-2xl bg-white/10 p-4 backdrop-blur md:flex-row">
            <input
              placeholder="Ville de départ"
              value={search.departure_city}
              onChange={(e) => setSearch({ ...search, departure_city: e.target.value })}
              className="flex-1 rounded-lg px-3 py-2 text-route-night placeholder:text-route-night/40"
            />
            <input
              placeholder="Ville d'arrivée"
              value={search.arrival_city}
              onChange={(e) => setSearch({ ...search, arrival_city: e.target.value })}
              className="flex-1 rounded-lg px-3 py-2 text-route-night placeholder:text-route-night/40"
            />
            <input
              type="date"
              value={search.date}
              onChange={(e) => setSearch({ ...search, date: e.target.value })}
              className="rounded-lg px-3 py-2 text-route-night"
            />
            <button type="submit" className="rounded-lg bg-route-ochre px-6 py-2 font-semibold">
              Rechercher
            </button>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Prochains trajets</h2>
          <Link to="/recherche" className="text-sm font-semibold text-route-teal">Voir tous les trajets →</Link>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {trips.map((trip) => <TripCard key={trip.id} trip={trip} />)}
          {trips.length === 0 && <p className="text-route-night/50">Aucun trajet disponible pour le moment.</p>}
        </div>
      </section>
    </div>
  )
}
