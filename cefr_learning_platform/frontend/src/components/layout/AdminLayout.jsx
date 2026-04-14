import React from 'react'
import { Outlet } from 'react-router-dom'

const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <header className="bg-gray-900 text-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold">Admin Panel</h1>
            </div>
            <nav className="flex space-x-8">
              <a href="/admin" className="text-gray-300 hover:text-white">Dashboard</a>
              <a href="/admin/users" className="text-gray-300 hover:text-white">Users</a>
              <a href="/admin/content" className="text-gray-300 hover:text-white">Content</a>
              <a href="/logout" className="text-red-400 hover:text-red-300">Logout</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout
