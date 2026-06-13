import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import AttestationForm from './pages/AttestationForm'
import Payment from './pages/Payment'
import DegreeView from './pages/DegreeView'
import Verification from './pages/Verification'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/verify" element={<Verification />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/application" element={<AttestationForm />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/degree" element={<DegreeView />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
