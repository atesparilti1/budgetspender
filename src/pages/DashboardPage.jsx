import React, { useState, useEffect } from 'react'
import { db } from '../config/firebase'
import { collection, query, where, getDocs } from 'firebase/firestore'
import { FaWallet, FaHome, FaShoppingCart, FaPiggyBank } from 'react-icons/fa'
import { useAuth } from '../context/AuthContext'
import BudgetForm from '../components/BudgetForm'
import BudgetBar from '../components/BudgetBar'
import LoadingSpinner from '../components/LoadingSpinner'

export default function DashboardPage() {
  const { user } = useAuth()
  const [expenses, setExpenses] = useState([])
  const [budgets, setBudgets] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (user) {
      fetchData()
    }
  }, [user])

  const fetchData = async () => {
    setError('')
    setLoading(true)
    try {
      const expensesData = await getDocs(
        query(collection(db, 'expenses'), where('userId', '==', user.uid))
      )
      const exps = expensesData.docs.map(d => ({
        id: d.id,
        ...d.data(),
        date: d.data().date?.toDate?.() || new Date(d.data().date)
      }))
      setExpenses(exps)

      const budgetsData = await getDocs(
        query(collection(db, 'budgets'), where('userId', '==', user.uid))
      )
      const budgetMap = {}
      budgetsData.docs.forEach(d => {
        budgetMap[d.data().category] = { id: d.id, ...d.data() }
      })
      setBudgets(budgetMap)
    } catch (fetchError) {
      console.error('Error fetching data:', fetchError)
      setError('Unable to load your dashboard. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const currentMonth = new Date().getMonth()
  const currentYear = new Date().getFullYear()

  const monthExpenses = expenses.filter(e => {
    const expDate = new Date(e.date)
    return expDate.getMonth() === currentMonth && expDate.getFullYear() === currentYear
  })

  const categoryTotals = {}
  monthExpenses.forEach(exp => {
    const cat = exp.category || 'Other'
    categoryTotals[cat] = (categoryTotals[cat] || 0) + parseFloat(exp.amount || 0)
  })

  const totalSpent = Object.values(categoryTotals).reduce((a, b) => a + b, 0)
  const remainingBudget = Math.max(0, (Object.values(budgets).reduce((sum, b) => sum + b.limit, 0) - totalSpent))

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800">👋 Welcome, {user?.email?.split('@')[0]}</h1>
        <p className="text-gray-600">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>

      {error && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="card flex items-center gap-3">
          <FaWallet className="text-blue-600 text-2xl" />
          <div>
            <p className="text-gray-600 text-sm">Total Spent</p>
            <p className="text-3xl font-bold text-blue-600">€{totalSpent.toFixed(2)}</p>
          </div>
        </div>
        <div className="card flex items-center gap-3">
          <FaHome className="text-blue-600 text-2xl" />
          <div>
            <p className="text-gray-600 text-sm">Rent</p>
            <p className="text-3xl font-bold text-blue-600">€{(categoryTotals['Rent'] || 0).toFixed(2)}</p>
          </div>
        </div>
        <div className="card flex items-center gap-3">
          <FaShoppingCart className="text-green-600 text-2xl" />
          <div>
            <p className="text-gray-600 text-sm">Groceries</p>
            <p className="text-3xl font-bold text-green-600">€{(categoryTotals['Groceries'] || 0).toFixed(2)}</p>
          </div>
        </div>
        <div className="card flex items-center gap-3">
          <FaPiggyBank className="text-green-600 text-2xl" />
          <div>
            <p className="text-gray-600 text-sm">Budget Remaining</p>
            <p className="text-3xl font-bold text-green-600">€{remainingBudget.toFixed(2)}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="card mb-8">
            <h2 className="text-2xl font-bold mb-6">Monthly Budget Overview</h2>
            {loading ? (
              <LoadingSpinner />
            ) : Object.keys(budgets).length > 0 ? (
              <div className="space-y-4">
                {Object.entries(budgets).map(([category, budget]) => (
                  <BudgetBar
                    key={category}
                    category={category}
                    limit={budget.limit}
                    spent={categoryTotals[category] || 0}
                  />
                ))}
              </div>
            ) : (
              <p className="text-gray-500">Set budgets in the form below to see progress bars.</p>
            )}
          </div>

          <div className="card">
            <h2 className="text-xl font-bold mb-4">Recent Transactions</h2>
            {monthExpenses.length === 0 ? (
              <p className="text-gray-500">No expenses this month — add one on the Expenses page to see recent activity.</p>
            ) : (
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {monthExpenses.slice(0, 5).map(exp => (
                  <div key={exp.id} className="flex justify-between items-center py-2 border-b">
                    <div>
                      <p className="font-medium">{exp.category}</p>
                      <p className="text-sm text-gray-600">{new Date(exp.date).toLocaleDateString()}</p>
                    </div>
                    <p className="font-bold">€{parseFloat(exp.amount || 0).toFixed(2)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="card h-fit">
          <h2 className="text-xl font-bold mb-4">Set Monthly Budget</h2>
          <BudgetForm onSubmit={fetchData} existingBudgets={budgets} />
        </div>
      </div>
    </div>
  )
}
