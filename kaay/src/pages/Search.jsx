import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import api from '../api/axios.js'
import TripCard from '../components/TripCard.jsx'
import Pagination from '../components/Pagination.jsx'

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [trips, setTrips] = useState([])
  const [meta, setMeta] = useState(null)
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    departure_city: searchParams.get('departure_city') || '',
    arrival_city: searchParams.get('arrival_city') || '',
    date: searchParams.get('date') || '',
    max_price: searchParams.get('max_price') || '',
    min_seats: searchParams.get('min_seats') || '',
  })

  const fetchTrips = (page = 1) => {
    setLoading(true)
    const params = { ...filters, page }
    api.get('/trips', { params }).then(({ data }) => {
      setTrips(data.data)
      setMeta(data.meta)
    }).finally(() => setLoading(false))
  }

  useEffect(() => {
    fetchTrips(1)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    setSearchParams(Object.fromEntries(Object.entries(filters).filter(([, v]) => v)))
    fetchTrips(1)
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-3xl font-bold">Rechercher un trajet</h1>

      <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-route-night/10 bg-white p-5 md:grid-cols-5">
        <input placeholder="Ville de départ" value={filters.departure_city} onChange={(e) => setFilters({ ...filters, departure_city: e.target.value })} className="rounded-lg border border-route-night/20 px-3 py-2" />
        <input placeholder="Ville d'arrivée" value={filters.arrival_city} onChange={(e) => setFilters({ ...filters, arrival_city: e.target.value })} className="rounded-lg border border-route-night/20 px-3 py-2" />
        <input type="date" value={filters.date} onChange={(e) => setFilters({ ...filters, date: e.target.value })} className="rounded-lg border border-route-night/20 px-3 py-2" />
        <input type="number" placeholder="Prix maximum" value={filters.max_price} onChange={(e) => setFilters({ ...filters, max_price: e.target.value })} className="rounded-lg border border-route-night/20 px-3 py-2" />
        <button type="submit" className="rounded-lg bg-route-ochre font-semibold text-white">Filtrer</button>
      </form>

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {loading && <p className="text-route-night/50">Chargement...</p>}
        {!loading && trips.map((trip) => <TripCard key={trip.id} trip={trip} />)}
        {!loading && trips.length === 0 && <p className="text-route-night/50">Aucun trajet ne correspond à votre recherche.</p>}
      </div>

      <Pagination meta={meta} onPageChange={fetchTrips} />
    </div>
  )
}
