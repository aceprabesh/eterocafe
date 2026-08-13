'use client'

import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { CoffeeLounge } from './scenes/CoffeeLounge'
import { PlayerController } from './player/PlayerController'
import { InteractionManager } from './interactions/InteractionManager'
import { Lighting } from './environment/Lighting'
import { HeldCup } from './objects/Cup'

interface SceneCanvasProps {
  quality?: 'low' | 'medium' | 'high' | 'auto'
}

function SceneContent() {
  return (
    <>
      <Lighting />
      <CoffeeLounge />
      <PlayerController />
      <InteractionManager />
      <HeldCup />
    </>
  )
}

export function SceneCanvas({ quality = 'medium' }: SceneCanvasProps) {
  const dpr = quality === 'low' ? 0.75 : quality === 'high' ? 2 : 1

  return (
    <Canvas
      dpr={dpr}
      camera={{ fov: 70, near: 0.1, far: 1000, position: [0, 1.6, 5] }}
      style={{ width: '100%', height: '100vh' }}
      shadows={quality !== 'low'}
      gl={{ antialias: quality !== 'low' }}
    >
      <Suspense fallback={null}>
        <SceneContent />
      </Suspense>
    </Canvas>
  )
}
