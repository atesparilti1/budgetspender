import React, { useState } from 'react'

export default function ExpenseForm({ categories, onSubmit }) {
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: categories[0] || 'Other',
    date: new Date().toISOString().split('T')[0]
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const validate = () => {
    const validationErrors = {}
    const amount = parseFloat(formData.amount)

    if (!formData.description.trim()) {
      validationErrors.description = 'Please enter a description.'
    }
    if (Number.isNaN(amount) || amount <= 0) {
      validationErrors.amount = 'Enter a positive amount.'
    }
    if (!formData.category) {
      validationErrors.category = 'Select a category.'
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
      await onSubmit({
        ...formData,
        amount: parseFloat(formData.amount),
        date: new Date(formData.date)
      })
      setFormData({
        description: '',
        amount: '',
        category: categories[0] || 'Other',
        date: new Date().toISOString().split('T')[0]
      })
    } catch (error) {
      console.error('Error submitting expense:', error)
      setErrors({ submit: 'Unable to add expense right now.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="expense-description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <input
          id="expense-description"
          type="text"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="e.g., Grocery shopping"
          className="input-field"
        />
        {errors.description && <p className="text-sm text-red-600 mt-1">{errors.description}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="expense-amount" className="block text-sm font-medium text-gray-700 mb-1">Amount (€)</label>
          <input
            id="expense-amount"
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            placeholder="0.00"
            step="0.01"
            className="input-field"
          />
          {errors.amount && <p className="text-sm text-red-600 mt-1">{errors.amount}</p>}
        </div>
        <div>
          <label htmlFor="expense-category" className="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <select
            id="expense-category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="input-field"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          {errors.category && <p className="text-sm text-red-600 mt-1">{errors.category}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="expense-date" className="block text-sm font-medium text-gray-700 mb-1">Date</label>
        <input
          id="expense-date"
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="input-field"
        />
      </div>

      {errors.submit && <p className="text-sm text-red-600">{errors.submit}</p>}

      <button
        type="submit"
        disabled={loading}
        className="btn btn-primary w-full"
      >
        {loading ? 'Processing...' : 'Add Expense'}
      </button>
    </form>
  )
}
