import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaHome, FaCreditCard, FaTrophy, FaUser, FaSignOutAlt } from 'react-icons/fa'
import { useAuth } from '../context/AuthContext'

export default function Navigation() {
  const { user, logout } = useAuth()
  const location = useLocation()

  const isActive = (path) => location.pathname === path ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50 rounded-lg' : 'text-gray-600 hover:text-blue-600'

  if (!user) return null

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-2xl font-bold text-blue-600">
            💰 Budget Tracker
          </Link>

          <div className="flex items-center space-x-2">
            <Link to="/" className={`flex items-center space-x-2 py-2 px-3 transition ${isActive('/')}`}>
              <FaHome /> <span>Dashboard</span>
            </Link>
            <Link to="/expenses" className={`flex items-center space-x-2 py-2 px-3 transition ${isActive('/expenses')}`}>
              <FaCreditCard /> <span>Expenses</span>
            </Link>
            <Link to="/goals" className={`flex items-center space-x-2 py-2 px-3 transition ${isActive('/goals')}`}>
              <FaTrophy /> <span>Goals</span>
            </Link>
            <Link to="/profile" className={`flex items-center space-x-2 py-2 px-3 transition ${isActive('/profile')}`}>
              <FaUser /> <span>Profile</span>
            </Link>
            <button onClick={logout} className="flex items-center space-x-2 py-2 px-3 text-red-600 hover:text-red-700 transition rounded-lg">
              <FaSignOutAlt /> <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
