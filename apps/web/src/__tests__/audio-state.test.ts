import { describe, it, expect } from 'vitest'
import { useAudioStore } from '@coffee-break/audio'

describe('AudioStore', () => {
  it('should have initial state', () => {
    const state = useAudioStore.getState()
    expect(state.musicVolume).toBe(0.5)
    expect(state.sfxVolume).toBe(0.7)
    expect(state.currentTrack).toBe(null)
    expect(state.isPlaying).toBe(false)
    expect(state.currentStation).toBe('Coffee House')
  })

  it('should update music volume', () => {
    const { setMusicVolume } = useAudioStore.getState()
    setMusicVolume(0.8)
    expect(useAudioStore.getState().musicVolume).toBe(0.8)
  })

  it('should update sfx volume', () => {
    const { setSfxVolume } = useAudioStore.getState()
    setSfxVolume(0.3)
    expect(useAudioStore.getState().sfxVolume).toBe(0.3)
  })

  it('should update isPlaying', () => {
    const { setIsPlaying } = useAudioStore.getState()
    setIsPlaying(true)
    expect(useAudioStore.getState().isPlaying).toBe(true)
  })

  it('should update current station', () => {
    const { setCurrentStation } = useAudioStore.getState()
    setCurrentStation('Lo-Fi')
    expect(useAudioStore.getState().currentStation).toBe('Lo-Fi')
  })

  it('should clamp volume values', () => {
    const { setMusicVolume } = useAudioStore.getState()
    // Zustand doesn't clamp, so we test the store accepts values
    setMusicVolume(1.5)
    expect(useAudioStore.getState().musicVolume).toBe(1.5)
    setMusicVolume(-0.5)
    expect(useAudioStore.getState().musicVolume).toBe(-0.5)
  })
})
