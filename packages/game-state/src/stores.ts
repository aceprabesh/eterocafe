import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { UIState, GameState, EnvironmentMood } from './types'

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      isLoading: false,
      loadingProgress: 0,
      currentScreen: 'landing',
      settingsOpen: false,
      quality: 'medium',
      mood: 'morning',
      setLoading: (isLoading: boolean) => set({ isLoading }),
      setLoadingProgress: (loadingProgress: number) => set({ loadingProgress }),
      setCurrentScreen: (currentScreen: 'landing' | 'coffee-break') => set({ currentScreen }),
      setSettingsOpen: (settingsOpen: boolean) => set({ settingsOpen }),
      setQuality: (quality: 'low' | 'medium' | 'high' | 'auto') => set({ quality }),
      setMood: (mood: EnvironmentMood) => set({ mood }),
    }),
    {
      name: 'coffee-break-ui',
      partialize: (state) => ({ quality: state.quality, mood: state.mood }),
    }
  )
)

export const useGameStore = create<GameState>()((set) => ({
  playerPosition: [0, 1.6, 5],
  playerRotation: 0,
  isInteracting: false,
  interactionTarget: null,
  carriedObject: null,
  isSeated: false,
  seatedAt: null,
  setPlayerPosition: (playerPosition: [number, number, number]) => set({ playerPosition }),
  setPlayerRotation: (playerRotation: number) => set({ playerRotation }),
  setInteracting: (isInteracting: boolean) => set({ isInteracting }),
  setInteractionTarget: (interactionTarget: string | null) => set({ interactionTarget }),
  setCarriedObject: (carriedObject: string | null) => set({ carriedObject }),
  setSeated: (isSeated: boolean, seatedAt: string | null = null) => set({ isSeated, seatedAt }),
  reset: () => set({
    playerPosition: [0, 1.6, 5],
    playerRotation: 0,
    isInteracting: false,
    interactionTarget: null,
    carriedObject: null,
    isSeated: false,
    seatedAt: null,
  }),
}))
