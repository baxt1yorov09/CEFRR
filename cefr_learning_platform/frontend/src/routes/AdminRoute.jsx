import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'

const AdminRoute = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth)

  // Temporary bypass for development - remove this in production
  const isDevelopment = process.env.NODE_ENV === 'development'
  
  if (isDevelopment) {
    return <Outlet />
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (user?.role !== 'admin') {
    return <Navigate to="/dashboard" replace />
  }

  return <Outlet />
}

export default AdminRoute
