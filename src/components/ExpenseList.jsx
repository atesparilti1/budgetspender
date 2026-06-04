import React, { useState } from 'react'
import { FaTrash } from 'react-icons/fa'
import { categoryConfig } from '../config/categories'

export default function ExpenseList({ expenses, onDelete }) {
  const [confirmId, setConfirmId] = useState(null)

  return (
    <div className="space-y-2">
      {expenses.map(expense => {
        const category = categoryConfig[expense.category] || categoryConfig.Other
        const isConfirming = confirmId === expense.id

        return (
          <div
            key={expense.id}
            className="flex flex-col gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{category.icon}</span>
              <div>
                <p className="font-semibold text-gray-800">{expense.description}</p>
                <p className="text-sm text-gray-600">{expense.category} • {new Date(expense.date).toLocaleDateString()}</p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4">
              <span className="text-lg font-bold text-gray-800">€{parseFloat(expense.amount || 0).toFixed(2)}</span>
              {isConfirming ? (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Are you sure?</span>
                  <button
                    type="button"
                    onClick={() => { onDelete(expense.id); setConfirmId(null) }}
                    className="btn btn-danger"
                    aria-label="Delete expense"
                  >
                    Delete
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmId(null)}
                    className="btn btn-secondary"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmId(expense.id)}
                  className="text-red-600 hover:text-red-700 transition"
                  aria-label="Delete expense"
                >
                  <FaTrash />
                </button>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
