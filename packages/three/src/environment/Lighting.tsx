'use client'

import { useThree } from '@react-three/fiber'
import { useEffect } from 'react'
import { useUIStore } from '@coffee-break/game-state'
import type { EnvironmentMood } from '@coffee-break/game-state'

// Mood lighting presets
const MOOD_LIGHTING: Record<EnvironmentMood, {
  ambient: { intensity: number; color: string }
  directional: { intensity: number; color: string }
  window: { intensity: number; color: string }
  outside: { intensity: number; color: string }
  lamp: { intensity: number; color: string }
}> = {
  morning: {
    ambient: { intensity: 0.5, color: '#fff8f0' },
    directional: { intensity: 0.9, color: '#fff8f0' },
    window: { intensity: 0.6, color: '#fff0e0' },
    outside: { intensity: 0.3, color: '#87CEEB' },
    lamp: { intensity: 0.2, color: '#fff5e6' },
  },
  rainy: {
    ambient: { intensity: 0.35, color: '#c0d0e0' },
    directional: { intensity: 0.4, color: '#d0e0f0' },
    window: { intensity: 0.3, color: '#a0b0c0' },
    outside: { intensity: 0.15, color: '#607080' },
    lamp: { intensity: 0.5, color: '#ffe8d0' },
  },
  night: {
    ambient: { intensity: 0.2, color: '#304050' },
    directional: { intensity: 0.1, color: '#405060' },
    window: { intensity: 0.1, color: '#203040' },
    outside: { intensity: 0.05, color: '#101820' },
    lamp: { intensity: 0.8, color: '#ffcc80' },
  },
}

export function Lighting() {
  const { scene } = useThree()
  const mood = useUIStore((s) => s.mood)

  useEffect(() => {
    scene.background = null
  }, [scene])

  const preset = MOOD_LIGHTING[mood] || MOOD_LIGHTING.morning

  return (
    <>
      {/* Ambient light for base illumination */}
      <ambientLight intensity={preset.ambient.intensity} color={preset.ambient.color} />

      {/* Main directional light (simulating window light) */}
      <directionalLight
        position={[5, 8, 5]}
        intensity={preset.directional.intensity}
        color={preset.directional.color}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-bias={-0.0001}
      />

      {/* Warm fill light from windows */}
      <pointLight
        position={[0, 3, -4]}
        intensity={preset.window.intensity}
        color={preset.window.color}
        distance={10}
        decay={2}
      />

      {/* Floor lamp light */}
      <pointLight
        position={[5, 1.8, 0]}
        intensity={preset.lamp.intensity}
        color={preset.lamp.color}
        distance={5}
        decay={2}
      />

      {/* Outside through window */}
      <pointLight
        position={[0, 2, -6]}
        intensity={preset.outside.intensity}
        color={preset.outside.color}
        distance={8}
        decay={2}
      />

      {/* Coffee machine area light */}
      <spotLight
        position={[-4, 3, -3]}
        angle={0.5}
        penumbra={0.5}
        intensity={0.4}
        color={preset.lamp.color}
        castShadow={false}
      />
    </>
  )
}
