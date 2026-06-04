import React, { useState, useEffect } from 'react'
import { db } from '../config/firebase'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function ProfilePage() {
  const { user, logout } = useAuth()
  const [profile, setProfile] = useState(null)
  const [editing, setEditing] = useState(false)
  const [savings, setSavings] = useState(0)
  const [currency, setCurrency] = useState('EUR')
  const navigate = useNavigate()

  useEffect(() => {
    if (user) {
      fetchProfile()
    }
  }, [user])

  const fetchProfile = async () => {
    try {
      const docRef = doc(db, 'users', user.uid)
      const docSnap = await getDoc(docRef)
      if (docSnap.exists()) {
        setProfile(docSnap.data())
        setSavings(docSnap.data().targetSavings || 0)
      }
    } catch (error) {
      console.error('Error fetching profile:', error)
    }
  }

  const handleSaveProfile = async () => {
    try {
      await setDoc(doc(db, 'users', user.uid), {
        targetSavings: savings,
        currency
      }, { merge: true })
      await fetchProfile()
    } catch (error) {
      console.error('Error saving profile:', error)
    } finally {
      setEditing(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">👤 Your Profile</h1>

        <div className="card mb-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Account Information</h2>
            <button
              onClick={() => setEditing(!editing)}
              className="btn btn-secondary"
            >
              {editing ? 'Cancel' : 'Edit Profile'}
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <p className="text-lg text-gray-800">{user?.email}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Monthly Savings Goal (€)
              </label>
              {editing ? (
                <input
                  type="number"
                  value={savings}
                  onChange={(e) => setSavings(parseFloat(e.target.value))}
                  className="input-field"
                />
              ) : (
                <p className="text-lg text-gray-800">€{savings.toFixed(2)}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
              {editing ? (
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="input-field"
                >
                  <option value="EUR">EUR (€) - Euros</option>
                  <option value="USD">USD ($) - US Dollar</option>
                  <option value="GBP">GBP (£) - British Pound</option>
                </select>
              ) : (
                <p className="text-lg text-gray-800">{currency === 'EUR' ? '€' : currency === 'USD' ? '$' : '£'} {currency}</p>
              )}
            </div>

            {editing && (
              <button
                onClick={handleSaveProfile}
                className="btn btn-primary w-full"
              >
                Save Changes
              </button>
            )}
          </div>
        </div>

        <details className="mt-8 border rounded-lg bg-blue-50 p-4 open:bg-blue-100">
          <summary className="cursor-pointer text-lg font-semibold text-blue-800">
            💡 Budget tips
          </summary>
          <div className="mt-3 text-blue-900 space-y-2">
            <p>Regularly review your spending habits to optimize your budget.</p>
            <p>Track rent and grocery spending first — these are often the largest monthly costs.</p>
            <p>Use savings goals to keep progress visible and consistent.</p>
          </div>
        </details>
      </div>
    </div>
  )
}
