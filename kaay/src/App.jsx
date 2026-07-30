import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import ProtectedRoute from './routes/ProtectedRoute.jsx'
import RoleRoute from './routes/RoleRoute.jsx'
 

import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Search from './pages/Search.jsx'
import TripDetail from './pages/TripDetail.jsx'
import Profile from './pages/Profile.jsx'
import DriverRequest from './pages/DriverRequest.jsx'
import DriverDashboard from './pages/DriverDashboard.jsx'
import PassengerDashboard from './pages/PassengerDashboard.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <Routes>
        {/* Routes publiques */}
        <Route path="/" element={<Home />} />
        <Route path="/recherche" element={<Search />} />
        <Route path="/trajets/:id" element={<TripDetail />} />
        <Route path="/connexion" element={<Login />} />
        <Route path="/inscription" element={<Register />} />

        {/* Routes protégées (utilisateur connecté) */}
        <Route element={<ProtectedRoute />}>
          <Route path="/profil" element={<Profile />} />
          <Route path="/devenir-conducteur" element={<DriverRequest />} />
          <Route path="/tableau-de-bord/passager" element={<PassengerDashboard />} />
        </Route>

        {/* Routes réservées aux conducteurs validés */}
        <Route element={<RoleRoute role="driver" />}>
          <Route path="/tableau-de-bord/conducteur" element={<DriverDashboard />} />
        </Route>

        {/* Routes réservées aux administrateurs */}
        <Route element={<RoleRoute role="admin" />}>
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>

        <Route path="*" element={<p className="px-6 py-16 text-center text-route-night/50">Page introuvable.</p>} />
      </Routes>
    </div>
  )
}
