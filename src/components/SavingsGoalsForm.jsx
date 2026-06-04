import React, { useState } from 'react'

export default function SavingsGoalsForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    targetAmount: ''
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
    const amount = parseFloat(formData.targetAmount)

    if (!formData.name.trim()) {
      validationErrors.name = 'Please enter a goal name.'
    }
    if (Number.isNaN(amount) || amount <= 0) {
      validationErrors.targetAmount = 'Enter a positive target amount.'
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
        name: formData.name,
        description: formData.description,
        targetAmount: parseFloat(formData.targetAmount)
      })
      setFormData({
        name: '',
        description: '',
        targetAmount: ''
      })
    } catch (error) {
      console.error('Error:', error)
      setErrors({ submit: 'Unable to create goal right now.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="goal-name" className="block text-sm font-medium text-gray-700 mb-1">Goal Name</label>
        <input
          id="goal-name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g., Holiday Trip"
          className="input-field"
        />
        {errors.name && <p className="text-sm text-red-600 mt-1">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="goal-description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea
          id="goal-description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="What is this goal for?"
          className="input-field h-20 resize-none"
          rows="3"
        />
      </div>

      <div>
        <label htmlFor="goal-target" className="block text-sm font-medium text-gray-700 mb-1">Target Amount (€)</label>
        <input
          id="goal-target"
          type="number"
          name="targetAmount"
          value={formData.targetAmount}
          onChange={handleChange}
          placeholder="0.00"
          step="0.01"
          className="input-field"
        />
        {errors.targetAmount && <p className="text-sm text-red-600 mt-1">{errors.targetAmount}</p>}
      </div>

      {errors.submit && <p className="text-sm text-red-600">{errors.submit}</p>}

      <button
        type="submit"
        disabled={loading}
        className="btn btn-secondary w-full"
      >
        {loading ? 'Creating...' : 'Create Goal'}
      </button>
    </form>
  )
}
