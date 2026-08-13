import type { AudioProvider, Track } from '../index'

const YOUTUBE_PLAYLISTS = {
  'Coffee House': 'PLx0pV1g3jEhJh1d2x1bL3d9O1N4R7kZQ',
  'Coding Break': 'PLx0pV1g3jEhJh1d2x1bL3d9O1N4R7kZQ',
  'Lo-Fi': 'PLx0pV1g3jEhJh1d2x1bL3d9O1N4R7kZQ',
  'Calm': 'PLx0pV1g3jEhJh1d2x1bL3d9O1N4R7kZQ',
  'Rainy Evening': 'PLx0pV1g3jEhJh1d2x1bL3d9O1N4R7kZQ',
  'Late Night': 'PLx0pV1g3jEhJh1d2x1bL3d9O1N4R7kZQ',
}

export type MusicStation = keyof typeof YOUTUBE_PLAYLISTS

export const MUSIC_STATIONS: { id: MusicStation; label: string }[] = [
  { id: 'Coffee House', label: '☕ Coffee House' },
  { id: 'Coding Break', label: '💻 Coding Break' },
  { id: 'Lo-Fi', label: '🎵 Lo-Fi' },
  { id: 'Calm', label: '🌿 Calm' },
  { id: 'Rainy Evening', label: '🌧️ Rainy Evening' },
  { id: 'Late Night', label: '🌙 Late Night' },
]

export class YouTubeProvider implements AudioProvider {
  private volume: number = 0.5
  private isPlaying: boolean = false
  private currentStation: MusicStation = 'Coffee House'
  private player: HTMLElement | null = null
  private iframe: HTMLIFrameElement | null = null

  async play(): Promise<void> {
    this.ensureIframe()
    this.isPlaying = true
  }

  pause(): void {
    this.isPlaying = false
  }

  next(): void {
    const stations = Object.keys(YOUTUBE_PLAYLISTS) as MusicStation[]
    const currentIndex = stations.indexOf(this.currentStation)
    const nextIndex = (currentIndex + 1) % stations.length
    this.currentStation = stations[nextIndex]
  }

  previous(): void {
    const stations = Object.keys(YOUTUBE_PLAYLISTS) as MusicStation[]
    const currentIndex = stations.indexOf(this.currentStation)
    const prevIndex = (currentIndex - 1 + stations.length) % stations.length
    this.currentStation = stations[prevIndex]
  }

  setVolume(volume: number): void {
    this.volume = Math.max(0, Math.min(1, volume))
  }

  getCurrentTrack(): Track | null {
    return {
      id: this.currentStation,
      title: this.currentStation,
      artist: 'Eterosoft Radio',
    }
  }

  getQueue(): Track[] {
    return Object.entries(YOUTUBE_PLAYLISTS).map(([id, _]) => ({
      id,
      title: id,
      artist: 'Eterosoft Radio',
    }))
  }

  getCurrentStation(): MusicStation {
    return this.currentStation
  }

  setStation(station: MusicStation): void {
    this.currentStation = station
  }

  getVolume(): number {
    return this.volume
  }

  getIsPlaying(): boolean {
    return this.isPlaying
  }

  private ensureIframe(): void {
    if (typeof document === 'undefined') return

    if (!this.iframe) {
      this.iframe = document.createElement('iframe')
      this.iframe.style.display = 'none'
      this.iframe.allow = 'autoplay; encrypted-media'
      document.body.appendChild(this.iframe)
    }

    const playlistId = YOUTUBE_PLAYLISTS[this.currentStation]
    this.iframe.src = `https://www.youtube.com/embed/${playlistId}?autoplay=1&controls=0&loop=1`
  }
}
