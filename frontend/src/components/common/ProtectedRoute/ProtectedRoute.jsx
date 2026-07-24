import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../../hooks/useAuth'
import Loader from '../Loader/Loader'

export default function ProtectedRoute({ role }) {
  const { user, loading, isAuthenticated } = useAuth()

  if (loading) return <Loader fullScreen />

  if (!isAuthenticated) return <Navigate to="/login" replace />

  if (role && user?.role !== role) {
    if (user?.role === 'admin') return <Navigate to="/admin/dashboard" replace />
    if (user?.role === 'organizer') return <Navigate to="/organizer/dashboard" replace />
    return <Navigate to="/student/dashboard" replace />
  }

  return <Outlet />
}