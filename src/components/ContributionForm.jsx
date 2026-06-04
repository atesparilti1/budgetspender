import React, { useState, useEffect } from 'react'

const contributionTypes = ['Goal Contribution', 'Investment', 'Savings', 'Other']

export default function ContributionForm({ goals, onSubmit }) {
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    type: contributionTypes[0],
    goalId: goals.length > 0 ? goals[0].id : '',
    date: new Date().toISOString().split('T')[0]
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (goals.length && !formData.goalId) {
      setFormData(prev => ({ ...prev, goalId: goals[0].id }))
    }
  }, [goals, formData.goalId])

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
    if (formData.type === 'Goal Contribution' && goals.length === 0) {
      validationErrors.goalId = 'Create a goal first.'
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
        description: formData.description,
        amount: parseFloat(formData.amount),
        category: formData.type,
        date: new Date(formData.date),
        goalId: formData.type === 'Goal Contribution' ? formData.goalId : null
      })
      setFormData({
        description: '',
        amount: '',
        type: contributionTypes[0],
        goalId: goals.length > 0 ? goals[0].id : '',
        date: new Date().toISOString().split('T')[0]
      })
    } catch (error) {
      console.error('Error submitting contribution:', error)
      setErrors({ submit: 'Unable to add contribution right now.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="contribution-type" className="block text-sm font-medium text-gray-700 mb-1">Contribution Type</label>
        <select
          id="contribution-type"
          name="type"
          value={formData.type}
          onChange={handleChange}
          className="input-field"
        >
          {contributionTypes.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      {formData.type === 'Goal Contribution' && (
        <div>
          <label htmlFor="contribution-goal" className="block text-sm font-medium text-gray-700 mb-1">Select Goal</label>
          {goals.length > 0 ? (
            <select
              id="contribution-goal"
              name="goalId"
              value={formData.goalId}
              onChange={handleChange}
              className="input-field"
            >
              {goals.map(goal => (
                <option key={goal.id} value={goal.id}>{goal.name}</option>
              ))}
            </select>
          ) : (
            <p className="text-sm text-gray-500">Create a goal first on the Goals page.</p>
          )}
          {errors.goalId && <p className="text-sm text-red-600 mt-1">{errors.goalId}</p>}
        </div>
      )}

      <div>
        <label htmlFor="contribution-description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <input
          id="contribution-description"
          type="text"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="e.g. Add to savings goal"
          className="input-field"
        />
        {errors.description && <p className="text-sm text-red-600 mt-1">{errors.description}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contribution-amount" className="block text-sm font-medium text-gray-700 mb-1">Amount (€)</label>
          <input
            id="contribution-amount"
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
          <label htmlFor="contribution-date" className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <input
            id="contribution-date"
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="input-field"
          />
        </div>
      </div>

      {errors.submit && <p className="text-sm text-red-600">{errors.submit}</p>}

      <button
        type="submit"
        disabled={loading || (formData.type === 'Goal Contribution' && goals.length === 0)}
        className="btn btn-primary w-full"
      >
        {loading ? 'Processing...' : 'Add Contribution'}
      </button>
    </form>
  )
}
