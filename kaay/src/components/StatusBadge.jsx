import React from 'react'

// Badge de statut coloré, réutilisé pour trajets et réservations
const STYLES = {
  scheduled: 'bg-route-teal/10 text-route-teal',
  ongoing: 'bg-route-ochre/10 text-route-ochre',
  completed: 'bg-emerald-100 text-emerald-700',
  cancelled: 'bg-route-clay/10 text-route-clay',
  pending: 'bg-amber-100 text-amber-700',
  confirmed: 'bg-route-teal/10 text-route-teal',
  refused: 'bg-route-clay/10 text-route-clay',
}

const LABELS = {
  scheduled: 'Programmé',
  ongoing: 'En cours',
  completed: 'Terminé',
  cancelled: 'Annulé',
  pending: 'En attente',
  confirmed: 'Confirmée',
  refused: 'Refusée',
  approved: 'Validé',
  rejected: 'Rejeté',
}

export default function StatusBadge({ status }) {
  return (
    <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${STYLES[status] || 'bg-gray-100 text-gray-700'}`}>
      {LABELS[status] || status}
    </span>
  )
}
