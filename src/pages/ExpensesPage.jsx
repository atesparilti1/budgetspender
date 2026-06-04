import React, { useState, useEffect } from 'react'
import { db } from '../config/firebase'
import { collection, query, where, getDocs, addDoc, serverTimestamp, updateDoc, doc, deleteDoc, increment } from 'firebase/firestore'
import { useAuth } from '../context/AuthContext'
import ExpenseForm from '../components/ExpenseForm'
import ContributionForm from '../components/ContributionForm'
import ExpenseList from '../components/ExpenseList'
import CategoryChart from '../components/CategoryChart'
import LoadingSpinner from '../components/LoadingSpinner'
import { categoryNames } from '../config/categories'

export default function ExpensesPage() {
  const { user } = useAuth()
  const [expenses, setExpenses] = useState([])
  const [goals, setGoals] = useState([])
  const [categories] = useState(categoryNames)
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchExpenses()
    fetchGoals()
  }, [user])

  const fetchExpenses = async () => {
    if (!user) return
    setError('')
    setLoading(true)
    try {
      const q = query(
        collection(db, 'expenses'),
        where('userId', '==', user.uid)
      )
      const snapshot = await getDocs(q)
      const expensesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        date: doc.data().date?.toDate?.() || new Date(doc.data().date)
      }))
      setExpenses(expensesData.sort((a, b) => b.date - a.date))
    } catch (error) {
      console.error('Error fetching expenses:', error)
      setError('Unable to load expenses. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const fetchGoals = async () => {
    if (!user) return

    try {
      const q = query(
        collection(db, 'goals'),
        where('userId', '==', user.uid)
      )
      const snapshot = await getDocs(q)
      setGoals(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })))
    } catch (error) {
      console.error('Error fetching goals:', error)
      setError('Unable to load goals. Please refresh the page.')
    }
  }

  const addExpense = async (expenseData) => {
    try {
      await addDoc(collection(db, 'expenses'), {
        ...expenseData,
        userId: user.uid,
        createdAt: serverTimestamp()
      })
      fetchExpenses()
      setShowForm(false)
    } catch (error) {
      console.error('Error adding expense:', error)
      setError('Unable to add expense. Please try again.')
    }
  }

  const addContribution = async (contributionData) => {
    try {
      await addDoc(collection(db, 'expenses'), {
        ...contributionData,
        userId: user.uid,
        createdAt: serverTimestamp()
      })

      if (contributionData.category === 'Goal Contribution' && contributionData.goalId) {
        const goalRef = doc(db, 'goals', contributionData.goalId)
        await updateDoc(goalRef, {
          savedAmount: increment(contributionData.amount)
        })
        fetchGoals()
      }

      fetchExpenses()
    } catch (error) {
      console.error('Error adding contribution:', error)
      setError('Unable to add contribution. Please try again.')
    }
  }

  const deleteExpense = async (id) => {
    try {
      await deleteDoc(doc(db, 'expenses', id))
      fetchExpenses()
    } catch (error) {
      console.error('Error deleting expense:', error)
    }
  }

  const currentMonth = new Date().toLocaleString('default', { month: 'long', year: 'numeric' })
  const monthExpenses = expenses.filter(e => {
    const expDate = new Date(e.date)
    const now = new Date()
    return expDate.getMonth() === now.getMonth() && expDate.getFullYear() === now.getFullYear()
  })

  const totalSpent = monthExpenses.reduce((sum, e) => sum + parseFloat(e.amount || 0), 0)

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">💳 Expense Tracker</h1>
        <p className="text-gray-600">{currentMonth} • Total Spent: €{totalSpent.toFixed(2)}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="card mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Add New Expense</h2>
              <button
                onClick={() => setShowForm(!showForm)}
                className="btn btn-secondary"
              >
                {showForm ? 'Cancel' : '+ Add Expense'}
              </button>
            </div>
            
            {showForm && (
              <ExpenseForm 
                categories={categories} 
                onSubmit={addExpense}
              />
            )}
          </div>

          <div className="card mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Add to Goals / Investments</h2>
            </div>
            <ContributionForm goals={goals} onSubmit={addContribution} />
          </div>

          <div className="card">
            <h2 className="text-xl font-bold mb-4">Recent Expenses</h2>
            {loading ? (
              <LoadingSpinner />
            ) : expenses.length === 0 ? (
              <p className="text-gray-500">No expenses yet — add one using the form above.</p>
            ) : (
              <ExpenseList
                expenses={expenses.slice(0, 10)}
                onDelete={deleteExpense}
              />
            )}
          </div>
        </div>

        <div>
          <div className="card">
            <h3 className="text-lg font-bold mb-4">Spending by Category</h3>
            {monthExpenses.length > 0 ? (
              <CategoryChart expenses={monthExpenses} />
            ) : (
              <p className="text-gray-500 text-center py-4">No category data yet — add expenses to see your budget breakdown.</p>
            )}
          </div>

          <div className="card mt-6">
            <h3 className="text-lg font-bold mb-4">Monthly Summary</h3>
            {monthExpenses.length > 0 ? (
              <div className="space-y-2">
                {categories.map(cat => {
                  const catTotal = monthExpenses
                    .filter(e => e.category === cat)
                    .reduce((sum, e) => sum + parseFloat(e.amount || 0), 0)
                  if (catTotal > 0) {
                    return (
                      <div key={cat} className="flex justify-between">
                        <span className="text-gray-700">{cat}</span>
                        <span className="font-semibold">€{catTotal.toFixed(2)}</span>
                      </div>
                    )
                  }
                })}
              </div>
            ) : (
              <p className="text-gray-500">No expenses this month — add your first transaction to see a summary.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
