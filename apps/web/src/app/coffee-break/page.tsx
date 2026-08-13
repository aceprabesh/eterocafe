'use client'

import { useEffect, useState, useCallback } from 'react'
import dynamic from 'next/dynamic'
import { useUIStore, useGameStore, useCoffeeStore } from '@coffee-break/game-state'
import { useAudioStore } from '@coffee-break/audio'
import { LoadingScreen, InteractionPrompt, SettingsPanel, CoffeeSelection } from '@coffee-break/ui'

// Dynamically import the 3D scene to avoid SSR issues
const SceneCanvas = dynamic(
  () => import('@coffee-break/three').then((mod) => mod.SceneCanvas),
  { ssr: false }
)

export default function CoffeeBreakPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [showContent, setShowContent] = useState(false)
  const [showCoffeeSelection, setShowCoffeeSelection] = useState(false)

  const { settingsOpen, setSettingsOpen, quality } = useUIStore()
  const { interactionTarget, setInteracting } = useGameStore()
  const coffeeState = useCoffeeStore((s) => s.state)
  const { currentTrack, isPlaying } = useAudioStore()

  // Handle coffee machine interaction
  useEffect(() => {
    if (interactionTarget === 'coffee-machine' && coffeeState === 'idle') {
      // Player pressed E on coffee machine - open selection
    }
  }, [interactionTarget, coffeeState])

  // Handle brewing progress - automatically transition states
  useEffect(() => {
    if (coffeeState === 'preparing') {
      const drink = useCoffeeStore.getState().selectedDrink
      if (drink) {
        const duration = useCoffeeStore.getState().progress >= 100 ? 0 : 2000 // quick completion for demo
        const timer = setTimeout(() => {
          useCoffeeStore.getState().completePouring()
        }, duration)
        return () => clearTimeout(timer)
      }
    }
  }, [coffeeState])

  // Open coffee selection when player interacts with coffee machine
  useEffect(() => {
    if (interactionTarget === 'coffee-machine') {
      setShowCoffeeSelection(true)
      setInteracting(true)
    }
  }, [interactionTarget, setInteracting])

  // Close coffee selection
  const handleCloseCoffeeSelection = useCallback(() => {
    setShowCoffeeSelection(false)
    setInteracting(false)
    // If brewing was cancelled or not started, reset
    if (coffeeState !== 'ready' && coffeeState !== 'pickedUp' && coffeeState !== 'placed') {
      useCoffeeStore.getState().reset()
    }
  }, [coffeeState, setInteracting])

  // ESC key handler for recovery
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Escape') {
        // Close settings if open
        if (settingsOpen) {
          setSettingsOpen(false)
        }
        // Close coffee selection if open
        if (showCoffeeSelection) {
          setShowCoffeeSelection(false)
          setInteracting(false)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [settingsOpen, showCoffeeSelection, setSettingsOpen, setInteracting])

  // Simulate loading progress
  useEffect(() => {
    if (!isLoading) return

    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + Math.random() * 15 + 5
      })
    }, 200)

    return () => clearInterval(interval)
  }, [isLoading])

  // When loading completes, show content
  useEffect(() => {
    if (loadingProgress >= 100) {
      setTimeout(() => {
        setIsLoading(false)
        setShowContent(true)
      }, 500)
    }
  }, [loadingProgress])

  const handleLoadingComplete = useCallback(() => {
    setLoadingProgress(100)
  }, [])

  // Show loading screen while loading
  if (isLoading) {
    return <LoadingScreen progress={loadingProgress} onComplete={handleLoadingComplete} />
  }

  // Get interaction prompt label
  const getPromptLabel = () => {
    if (coffeeState === 'ready') return 'Pick Up Coffee'
    if (coffeeState === 'placed') return 'Drink Coffee'
    switch (interactionTarget) {
      case 'coffee-machine':
        return 'Use Coffee Machine'
      case 'radio':
        return 'Toggle Radio'
      case 'sofa':
        return 'Sit'
      case 'chair':
        return 'Sit'
      default:
        return ''
    }
  }

  return (
    <div className="fixed inset-0 bg-brand-primary">
      {/* 3D Scene */}
      {showContent && (
        <SceneCanvas quality={quality} />
      )}

      {/* UI Overlay */}
      <div className="pointer-events-none fixed inset-0 z-30">
        {/* Top bar */}
        <div className="flex items-center justify-between p-4">
          <div className="pointer-events-auto flex items-center gap-2 rounded-full bg-brand-primary/80 px-4 py-2 backdrop-blur-sm">
            <span className="font-display text-lg font-bold text-brand-cream">Eterosoft</span>
            <span className="text-brand-warm">Coffee Break</span>
          </div>

          <div className="pointer-events-auto flex items-center gap-3">
            {/* Coffee state indicator */}
            {coffeeState !== 'idle' && coffeeState !== 'selecting' && (
              <div className="hidden items-center gap-2 rounded-full bg-brand-primary/80 px-4 py-2 backdrop-blur-sm md:flex">
                <div className={`h-2 w-2 rounded-full ${
                  coffeeState === 'ready' ? 'bg-green-500' :
                  coffeeState === 'pickedUp' ? 'bg-yellow-500' :
                  coffeeState === 'placed' ? 'bg-blue-500' :
                  coffeeState === 'consumed' ? 'bg-gray-500' :
                  'bg-brand-accent animate-pulse'
                }`} />
                <span className="text-sm text-brand-cream/80">
                  {coffeeState === 'ready' ? 'Coffee Ready!' :
                   coffeeState === 'pickedUp' ? 'Holding Coffee' :
                   coffeeState === 'placed' ? 'Coffee Placed' :
                   coffeeState === 'consumed' ? 'Coffee Finished' :
                   'Brewing...'}
                </span>
              </div>
            )}

            {/* Now playing indicator */}
            {isPlaying && currentTrack && (
              <div className="hidden items-center gap-2 rounded-full bg-brand-primary/80 px-4 py-2 backdrop-blur-sm md:flex">
                <div className="h-2 w-2 animate-pulse-soft rounded-full bg-brand-accent" />
                <span className="text-sm text-brand-cream/80">{currentTrack.title}</span>
              </div>
            )}

            {/* Settings button */}
            <button
              onClick={() => setSettingsOpen(true)}
              className="rounded-full bg-brand-primary/80 p-2 text-brand-cream backdrop-blur-sm transition-colors hover:bg-brand-secondary/80"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Interaction prompt */}
        <InteractionPrompt
          label={getPromptLabel()}
          visible={!!interactionTarget && getPromptLabel() !== ''}
        />

        {/* Controls hint */}
        <div className="fixed bottom-4 left-4 rounded-lg bg-brand-primary/60 px-3 py-2 text-xs text-brand-cream/60 backdrop-blur-sm">
          <div className="flex gap-4">
            <span><kbd className="rounded bg-brand-secondary/80 px-1">WASD</kbd> Move</span>
            <span><kbd className="rounded bg-brand-secondary/80 px-1">Mouse</kbd> Look</span>
            <span><kbd className="rounded bg-brand-secondary/80 px-1">E</kbd> Interact</span>
            <span><kbd className="rounded bg-brand-secondary/80 px-1">ESC</kbd> Menu</span>
          </div>
        </div>

        {/* Mobile warning */}
        <div className="fixed bottom-4 right-4 rounded-lg bg-brand-primary/60 px-3 py-2 text-xs text-brand-cream/40 backdrop-blur-sm md:hidden">
          Desktop recommended for best experience
        </div>
      </div>

      {/* Settings panel */}
      {settingsOpen && <SettingsPanel onClose={() => setSettingsOpen(false)} />}

      {/* Coffee selection modal */}
      {showCoffeeSelection && (
        <CoffeeSelection onClose={handleCloseCoffeeSelection} />
      )}
    </div>
  )
}
