import React from 'react'
import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge.jsx'

export default function TripCard({ trip }) {
  const date = new Date(trip.departure_datetime)

  return (
    <Link
      to={`/trajets/${trip.id}`}
      className="block rounded-2xl border border-route-night/10 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="font-display text-lg font-semibold">
            {trip.departure_city} <span className="text-route-ochre">→</span> {trip.arrival_city}
          </p>
          <p className="text-sm text-route-night/60">
            {date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })} · {date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
        <StatusBadge status={trip.status} />
      </div>

      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="text-route-night/70">
          {trip.driver?.name} {trip.driver?.average_rating > 0 && `· ★ ${trip.driver.average_rating}`}
        </span>
        <span className="text-route-night/70">{trip.available_seats} place(s) restante(s)</span>
      </div>

      <p className="mt-3 font-display text-xl font-bold text-route-ochre">{trip.price_per_seat} FCFA <span className="text-sm font-body font-normal text-route-night/50">/ place</span></p>
    </Link>
  )
}
