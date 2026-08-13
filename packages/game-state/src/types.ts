export type EnvironmentMood = 'morning' | 'rainy' | 'night'

export interface UIState {
  isLoading: boolean
  loadingProgress: number
  currentScreen: 'landing' | 'coffee-break'
  settingsOpen: boolean
  quality: 'low' | 'medium' | 'high' | 'auto'
  mood: EnvironmentMood
  setLoading: (isLoading: boolean) => void
  setLoadingProgress: (progress: number) => void
  setCurrentScreen: (screen: 'landing' | 'coffee-break') => void
  setSettingsOpen: (open: boolean) => void
  setQuality: (quality: 'low' | 'medium' | 'high' | 'auto') => void
  setMood: (mood: EnvironmentMood) => void
}

export interface GameState {
  playerPosition: [number, number, number]
  playerRotation: number
  isInteracting: boolean
  interactionTarget: string | null
  carriedObject: string | null
  isSeated: boolean
  seatedAt: string | null
  setPlayerPosition: (position: [number, number, number]) => void
  setPlayerRotation: (rotation: number) => void
  setInteracting: (interacting: boolean) => void
  setInteractionTarget: (target: string | null) => void
  setCarriedObject: (obj: string | null) => void
  setSeated: (seated: boolean, at: string | null) => void
  reset: () => void
}
