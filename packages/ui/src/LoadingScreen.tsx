'use client'

import { useEffect, useState } from 'react'

interface LoadingScreenProps {
  progress: number
  onComplete?: () => void
}

export function LoadingScreen({ progress, onComplete }: LoadingScreenProps) {
  const [showComplete, setShowComplete] = useState(false)

  useEffect(() => {
    if (progress >= 100) {
      setShowComplete(true)
      const timer = setTimeout(() => {
        onComplete?.()
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [progress, onComplete])

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-brand-primary">
      <div className="mb-8 text-center">
        <h1 className="font-display text-3xl font-bold text-brand-cream md:text-4xl">
          Eterosoft
          <span className="block text-brand-warm">Coffee Break</span>
        </h1>
      </div>

      <div className="w-64">
        <div className="mb-2 h-1 w-full overflow-hidden rounded-full bg-brand-secondary">
          <div
            className="h-full rounded-full bg-brand-accent transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="text-center text-sm text-brand-cream/60">
          {showComplete ? 'Ready!' : `Loading... ${Math.round(progress)}%`}
        </div>
      </div>
    </div>
  )
}
