import React, { useState, useEffect } from 'react'
import { db } from '../config/firebase'
import { collection, query, where, getDocs, addDoc, serverTimestamp, deleteDoc, doc } from 'firebase/firestore'
import { useAuth } from '../context/AuthContext'
import SavingsGoalsForm from '../components/SavingsGoalsForm'
import GoalProgressBar from '../components/GoalProgressBar'
import LoadingSpinner from '../components/LoadingSpinner'

export default function GoalsPage() {
  const { user } = useAuth()
  const [goals, setGoals] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [confirmGoalId, setConfirmGoalId] = useState(null)

  useEffect(() => {
    fetchGoals()
  }, [user])

  const fetchGoals = async () => {
    if (!user) return
    setError('')
    setLoading(true)
    try {
      const q = query(
        collection(db, 'goals'),
        where('userId', '==', user.uid)
      )
      const snapshot = await getDocs(q)
      setGoals(snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })))
    } catch (fetchError) {
      console.error('Error fetching goals:', fetchError)
      setError('Unable to load goals. Please refresh the page.')
    } finally {
      setLoading(false)
    }
  }

  const addGoal = async (goalData) => {
    setError('')
    try {
      await addDoc(collection(db, 'goals'), {
        ...goalData,
        userId: user.uid,
        createdAt: serverTimestamp(),
        savedAmount: 0
      })
      fetchGoals()
    } catch (submitError) {
      console.error('Error adding goal:', submitError)
      setError('Unable to add goal. Please try again.')
    }
  }

  const deleteGoal = async (id) => {
    setError('')
    try {
      await deleteDoc(doc(db, 'goals', id))
      setConfirmGoalId(null)
      fetchGoals()
    } catch (deleteError) {
      console.error('Error deleting goal:', deleteError)
      setError('Unable to delete goal. Please try again.')
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">🎯 Savings Goals</h1>
        <p className="text-gray-600">Set and track your financial goals</p>
      </div>

      {error && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="card">
            <h2 className="text-xl font-bold mb-6">Your Goals</h2>
            {loading ? (
              <LoadingSpinner />
            ) : goals.length === 0 ? (
              <p className="text-gray-500">No goals yet — create one below to start saving toward your plan.</p>
            ) : (
              <div className="space-y-4">
                {goals.map(goal => (
                  <div key={goal.id} className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-start mb-2">
                      <div>
                        <h3 className="font-bold text-lg">{goal.name}</h3>
                        <p className="text-gray-600 text-sm">{goal.description}</p>
                      </div>
                      {confirmGoalId === goal.id ? (
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-600">Confirm delete?</span>
                          <button
                            type="button"
                            onClick={() => deleteGoal(goal.id)}
                            className="btn btn-danger"
                            aria-label="Delete goal"
                          >
                            Delete
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmGoalId(null)}
                            className="btn btn-secondary"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmGoalId(goal.id)}
                          className="text-red-600 hover:text-red-700"
                          aria-label="Delete goal"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                    <GoalProgressBar
                      current={goal.savedAmount || 0}
                      target={goal.targetAmount}
                    />
                    <div className="flex justify-between mt-2 text-sm text-gray-600">
                      <span>€{(goal.savedAmount || 0).toFixed(2)} / €{goal.targetAmount.toFixed(2)}</span>
                      <span>{((goal.savedAmount || 0) / goal.targetAmount * 100).toFixed(0)}%</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold mb-4">Create New Goal</h2>
          <SavingsGoalsForm onSubmit={addGoal} />
        </div>
      </div>
    </div>
  )
}
