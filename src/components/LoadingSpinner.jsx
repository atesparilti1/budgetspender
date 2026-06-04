import React from 'react'

export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-8">
      <div className="inline-block animate-spin rounded-full h-10 w-10 border-4 border-blue-200 border-t-blue-600" />
    </div>
  )
}
