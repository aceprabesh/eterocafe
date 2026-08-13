export interface Track {
  id: string
  title: string
  artist: string
  duration?: number
}

export interface AudioProvider {
  play(): Promise<void> | void
  pause(): void
  next(): void
  previous(): void
  setVolume(volume: number): void
  getCurrentTrack?: () => Track | null
  getQueue?: () => Track[]
}

export { YouTubeProvider } from './providers/YouTubeProvider'
export type { MusicStation } from './providers/YouTubeProvider'
export { useAudioStore } from './store'
export type { AudioState } from './store'
