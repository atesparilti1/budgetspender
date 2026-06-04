import React, { useState, useEffect } from 'react'
import { db } from '../config/firebase'
import { collection, addDoc, serverTimestamp, doc, updateDoc } from 'firebase/firestore'
import { useAuth } from '../context/AuthContext'
import { budgetCategories } from '../config/categories'

export default function BudgetForm({ onSubmit, existingBudgets }) {
  const { user } = useAuth()
  const [selectedCategory, setSelectedCategory] = useState(budgetCategories[0])
  const [budgetLimit, setBudgetLimit] = useState('')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (existingBudgets[selectedCategory]) {
      setBudgetLimit(existingBudgets[selectedCategory].limit.toString())
    } else {
      setBudgetLimit('')
    }
  }, [selectedCategory, existingBudgets])

  const validate = () => {
    const validationErrors = {}
    const amount = parseFloat(budgetLimit)

    if (!selectedCategory) {
      validationErrors.selectedCategory = 'Please choose a category.'
    }
    if (Number.isNaN(amount) || amount <= 0) {
      validationErrors.budgetLimit = 'Budget must be a positive number.'
    }

    setErrors(validationErrors)
    return Object.keys(validationErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrors({})
    if (!validate()) return

    setLoading(true)
    try {
      const amount = parseFloat(budgetLimit)
      if (existingBudgets[selectedCategory]) {
        const budgetId = existingBudgets[selectedCategory].id
        await updateDoc(doc(db, 'budgets', budgetId), {
          limit: amount
        })
      } else {
        await addDoc(collection(db, 'budgets'), {
          userId: user.uid,
          category: selectedCategory,
          limit: amount,
          createdAt: serverTimestamp()
        })
      }
      await onSubmit()
    } catch (error) {
      console.error('Error:', error)
      setErrors({ submit: 'Unable to save budget. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="budget-category" className="block text-sm font-medium text-gray-700 mb-1">Category</label>
        <select
          id="budget-category"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="input-field"
        >
          {budgetCategories.map(cat => (
            <option key={cat} value={cat}>
              {cat} {existingBudgets[cat] ? '✓' : ''}
            </option>
          ))}
        </select>
        {errors.selectedCategory && <p className="text-sm text-red-600 mt-1">{errors.selectedCategory}</p>}
      </div>

      <div>
        <label htmlFor="budget-limit" className="block text-sm font-medium text-gray-700 mb-1">Monthly Limit (€)</label>
        <input
          id="budget-limit"
          type="number"
          value={budgetLimit}
          onChange={(e) => setBudgetLimit(e.target.value)}
          placeholder="0.00"
          step="0.01"
          className="input-field"
        />
        {errors.budgetLimit && <p className="text-sm text-red-600 mt-1">{errors.budgetLimit}</p>}
      </div>

      {errors.submit && <p className="text-sm text-red-600">{errors.submit}</p>}

      <button
        type="submit"
        disabled={loading}
        className="btn btn-primary w-full"
      >
        {loading ? 'Setting...' : existingBudgets[selectedCategory] ? 'Update Budget' : 'Set Budget'}
      </button>
    </form>
  )
}
