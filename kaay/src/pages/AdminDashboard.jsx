import React, { useEffect, useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import api from '../api/axios.js'
import StatusBadge from '../components/StatusBadge.jsx'

const TABS = [
  { key: 'stats', label: 'Statistiques' },
  { key: 'driver-requests', label: 'Demandes conducteur' },
  { key: 'users', label: 'Utilisateurs' },
  { key: 'reports', label: 'Signalements' },
]

export default function AdminDashboard() {
  const [tab, setTab] = useState('stats')
  const [stats, setStats] = useState(null)
  const [driverRequests, setDriverRequests] = useState([])
  const [users, setUsers] = useState([])
  const [reports, setReports] = useState([])

  useEffect(() => {
    if (tab === 'stats') api.get('/admin/stats').then(({ data }) => setStats(data))
    if (tab === 'driver-requests') api.get('/admin/driver-requests').then(({ data }) => setDriverRequests(data.data))
    if (tab === 'users') api.get('/admin/users').then(({ data }) => setUsers(data.data))
    if (tab === 'reports') api.get('/admin/reports').then(({ data }) => setReports(data.data ?? data))
  }, [tab])

  const respondDriverRequest = async (id, status) => {
    const rejection_reason = status === 'rejected' ? window.prompt("Motif du rejet ?") || '' : null
    await api.patch(`/admin/driver-requests/${id}`, { status, rejection_reason })
    api.get('/admin/driver-requests').then(({ data }) => setDriverRequests(data.data))
  }

  const toggleActive = async (id) => {
    await api.patch(`/admin/users/${id}/toggle-active`)
    api.get('/admin/users').then(({ data }) => setUsers(data.data))
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-3xl font-bold">Administration</h1>

      <div className="mt-6 flex gap-2 border-b border-route-night/10">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 text-sm font-semibold ${tab === t.key ? 'border-b-2 border-route-ochre text-route-ochre' : 'text-route-night/50'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'stats' && stats && (
        <div className="mt-8 space-y-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
            {[
              ['Utilisateurs', stats.total_users],
              ['Conducteurs validés', stats.total_drivers],
              ['Trajets', stats.total_trips],
              ['Réservations', stats.total_reservations],
              ["Taux d'occupation", `${stats.occupation_rate}%`],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-route-night/10 bg-white p-4 text-center">
                <p className="font-display text-2xl font-bold text-route-ochre">{value}</p>
                <p className="text-xs text-route-night/60">{label}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-route-night/10 bg-white p-6">
            <h3 className="font-semibold">Trajets par mois</h3>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.trips_per_month}>
                  <XAxis dataKey="month" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="total" fill="#C97A2B" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl border border-route-night/10 bg-white p-6">
            <h3 className="font-semibold">Top conducteurs</h3>
            <ul className="mt-3 divide-y divide-route-night/5">
              {stats.top_drivers.map((d) => (
                <li key={d.id} className="flex items-center justify-between py-2 text-sm">
                  <span>{d.name}</span>
                  <span className="text-route-night/60">{d.trips_count} trajets · ★ {d.average_rating}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {tab === 'driver-requests' && (
        <div className="mt-8 space-y-3">
          {driverRequests.map((r) => (
            <div key={r.id} className="flex items-center justify-between rounded-xl border border-route-night/10 bg-white p-4">
              <div>
                <p className="font-medium">Permis {r.license_number} — {r.vehicle_brand} {r.vehicle_model} ({r.vehicle_plate})</p>
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge status={r.status} />
                {r.status === 'pending' && (
                  <>
                    <button onClick={() => respondDriverRequest(r.id, 'approved')} className="rounded-lg bg-route-teal px-3 py-1.5 text-sm font-semibold text-white">Valider</button>
                    <button onClick={() => respondDriverRequest(r.id, 'rejected')} className="rounded-lg bg-route-clay px-3 py-1.5 text-sm font-semibold text-white">Rejeter</button>
                  </>
                )}
              </div>
            </div>
          ))}
          {driverRequests.length === 0 && <p className="text-route-night/50">Aucune demande en attente.</p>}
        </div>
      )}

      {tab === 'users' && (
        <div className="mt-8 overflow-hidden rounded-xl border border-route-night/10 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-route-sand text-xs uppercase text-route-night/50">
              <tr><th className="px-4 py-3">Nom</th><th className="px-4 py-3">Email</th><th className="px-4 py-3">Statut</th><th className="px-4 py-3"></th></tr>
            </thead>
            <tbody className="divide-y divide-route-night/5">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="px-4 py-3">{u.name}</td>
                  <td className="px-4 py-3">{u.email}</td>
                  <td className="px-4 py-3">{u.is_active ? <span className="text-route-teal">Actif</span> : <span className="text-route-clay">Désactivé</span>}</td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => toggleActive(u.id)} className="rounded-lg border border-route-night/20 px-3 py-1 text-xs font-semibold">
                      {u.is_active ? 'Désactiver' : 'Activer'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'reports' && (
        <div className="mt-8 space-y-3">
          {reports.map((r) => (
            <div key={r.id} className="rounded-xl border border-route-night/10 bg-white p-4">
              <p className="font-medium">{r.reason}</p>
              <p className="mt-1 text-sm text-route-night/60">
                Signalé par {r.reporter?.name} contre {r.reported_user?.name}
              </p>
            </div>
          ))}
          {reports.length === 0 && <p className="text-route-night/50">Aucun signalement.</p>}
        </div>
      )}
    </div>
  )
}
