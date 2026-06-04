import React from 'react'
import { categoryConfig } from '../config/categories'

export default function CategoryChart({ expenses }) {
  const categoryTotals = {}
  expenses.forEach(exp => {
    const cat = exp.category || 'Other'
    categoryTotals[cat] = (categoryTotals[cat] || 0) + parseFloat(exp.amount || 0)
  })

  const total = Object.values(categoryTotals).reduce((a, b) => a + b, 0)
  const sorted = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])

  return (
    <div className="space-y-4">
      {sorted.map(([category, amount]) => {
        const percentage = (amount / total) * 100
        const config = categoryConfig[category] || categoryConfig.Other

        return (
          <div key={category}>
            <div className="flex justify-between mb-1">
              <span className="text-sm font-medium">{config.icon} {category}</span>
              <span className="text-sm font-bold">€{amount.toFixed(2)}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="h-2 rounded-full transition-all"
                style={{
                  width: `${percentage}%`,
                  backgroundColor: config.color
                }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}
