import React from 'react'

export default function GoalProgressBar({ current, target }) {
  const percentage = Math.min((current / target) * 100, 100)
  
  return (
    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
      <div
        className="h-3 rounded-full transition-all duration-300"
        style={{
          width: `${percentage}%`,
          backgroundColor: percentage >= 75 ? '#10b981' : percentage >= 50 ? '#f59e0b' : '#ef4444'
        }}
      />
    </div>
  )
}
