import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Track } from './index'
import type { MusicStation } from './providers/YouTubeProvider'

export interface AudioState {
  musicVolume: number
  sfxVolume: number
  currentTrack: Track | null
  isPlaying: boolean
  currentStation: MusicStation
  setMusicVolume: (volume: number) => void
  setSfxVolume: (volume: number) => void
  setCurrentTrack: (track: Track | null) => void
  setIsPlaying: (playing: boolean) => void
  setCurrentStation: (station: MusicStation) => void
}

export const useAudioStore = create<AudioState>()(
  persist(
    (set) => ({
      musicVolume: 0.5,
      sfxVolume: 0.7,
      currentTrack: null,
      isPlaying: false,
      currentStation: 'Coffee House',
      setMusicVolume: (musicVolume: number) => set({ musicVolume }),
      setSfxVolume: (sfxVolume: number) => set({ sfxVolume }),
      setCurrentTrack: (currentTrack: Track | null) => set({ currentTrack }),
      setIsPlaying: (isPlaying: boolean) => set({ isPlaying }),
      setCurrentStation: (currentStation: MusicStation) => set({ currentStation }),
    }),
    {
      name: 'coffee-break-audio',
      partialize: (state) => ({
        musicVolume: state.musicVolume,
        sfxVolume: state.sfxVolume,
        currentStation: state.currentStation,
      }),
    }
  )
)
