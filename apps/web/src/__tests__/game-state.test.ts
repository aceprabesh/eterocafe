import { describe, it, expect } from 'vitest'
import { useGameStore } from '@coffee-break/game-state'

describe('GameState Store', () => {
  it('should have initial state', () => {
    const state = useGameStore.getState()
    expect(state.playerPosition).toEqual([0, 1.6, 5])
    expect(state.playerRotation).toBe(0)
    expect(state.isInteracting).toBe(false)
    expect(state.interactionTarget).toBe(null)
    expect(state.carriedObject).toBe(null)
    expect(state.isSeated).toBe(false)
    expect(state.seatedAt).toBe(null)
  })

  it('should update player position', () => {
    const { setPlayerPosition } = useGameStore.getState()
    setPlayerPosition([1, 2, 3])
    expect(useGameStore.getState().playerPosition).toEqual([1, 2, 3])
  })

  it('should update player rotation', () => {
    const { setPlayerRotation } = useGameStore.getState()
    setPlayerRotation(Math.PI)
    expect(useGameStore.getState().playerRotation).toBe(Math.PI)
  })

  it('should update interaction state', () => {
    const { setInteracting, setInteractionTarget } = useGameStore.getState()
    setInteracting(true)
    expect(useGameStore.getState().isInteracting).toBe(true)
    setInteractionTarget('coffee-machine')
    expect(useGameStore.getState().interactionTarget).toBe('coffee-machine')
  })

  it('should update carried object', () => {
    const { setCarriedObject } = useGameStore.getState()
    setCarriedObject('coffee-cup')
    expect(useGameStore.getState().carriedObject).toBe('coffee-cup')
  })

  it('should update seated state', () => {
    const { setSeated } = useGameStore.getState()
    setSeated(true, 'sofa')
    expect(useGameStore.getState().isSeated).toBe(true)
    expect(useGameStore.getState().seatedAt).toBe('sofa')
  })

  it('should reset state', () => {
    const store = useGameStore.getState()
    store.setPlayerPosition([10, 20, 30])
    store.setInteracting(true)
    store.setCarriedObject('cup')
    store.setSeated(true, 'chair')

    store.reset()

    const state = useGameStore.getState()
    expect(state.playerPosition).toEqual([0, 1.6, 5])
    expect(state.isInteracting).toBe(false)
    expect(state.carriedObject).toBe(null)
    expect(state.isSeated).toBe(false)
  })
})
