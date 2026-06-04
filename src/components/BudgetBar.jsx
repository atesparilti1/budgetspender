import React from 'react'
import { categoryConfig } from '../config/categories'

export default function BudgetBar({ category, limit, spent }) {
  const percentage = Math.min((spent / limit) * 100, 100)
  const remaining = limit - spent
  const isOverBudget = spent > limit
  const categoryMeta = categoryConfig[category] || categoryConfig.Other

  const getFillColor = () => {
    if (isOverBudget) return '#dc2626'
    if (percentage <= 25) return '#86efac'
    if (percentage <= 50) return '#4ade80'
    if (percentage <= 75) return '#22c55e'
    return '#15803d'
  }

  const textColor = isOverBudget ? 'text-red-700' : 'text-emerald-700'

  return (
    <div className="bg-gray-50 p-4 rounded-lg">
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-semibold text-gray-800 flex items-center gap-2">
          <span>{categoryMeta.icon}</span>
          {category}
        </h3>
        <span className={`text-sm font-bold ${textColor}`}>
          €{spent.toFixed(2)} / €{limit.toFixed(2)}
        </span>
      </div>
      
      <div className="w-full rounded-full h-3 overflow-hidden mb-2" style={{ backgroundColor: '#e5e7eb' }}>
        <div
          className="h-3 rounded-full transition-all duration-500"
          style={{
            width: `${percentage}%`,
            backgroundColor: getFillColor(),
            boxShadow: isOverBudget ? '0 0 8px rgba(220, 38, 38, 0.4)' : '0 0 8px rgba(34, 197, 94, 0.15)'
          }}
        />
      </div>

      <div className="flex justify-between items-center text-sm text-gray-600">
        <span>{percentage.toFixed(0)}% spent</span>
        <span className={`${textColor} font-semibold`}>
          {isOverBudget ? `Over by €${Math.abs(remaining).toFixed(2)}` : `€${remaining.toFixed(2)} remaining`}
        </span>
      </div>
    </div>
  )
}
