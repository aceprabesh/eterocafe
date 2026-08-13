'use client'

import { useUIStore } from '@coffee-break/game-state'
import { useAudioStore } from '@coffee-break/audio'
import type { MusicStation } from '@coffee-break/audio'
import type { EnvironmentMood } from '@coffee-break/game-state'

const STATIONS: { id: MusicStation; label: string }[] = [
  { id: 'Coffee House', label: '☕ Coffee House' },
  { id: 'Coding Break', label: '💻 Coding Break' },
  { id: 'Lo-Fi', label: '🎵 Lo-Fi' },
  { id: 'Calm', label: '🌿 Calm' },
  { id: 'Rainy Evening', label: '🌧️ Rainy Evening' },
  { id: 'Late Night', label: '🌙 Late Night' },
]

const MOODS: { id: EnvironmentMood; label: string; description: string }[] = [
  { id: 'morning', label: '🌅 Morning', description: 'Bright and fresh' },
  { id: 'rainy', label: '🌧️ Rainy', description: 'Cozy and calm' },
  { id: 'night', label: '🌙 Night', description: 'Warm and relaxing' },
]

interface SettingsPanelProps {
  onClose: () => void
}

export function SettingsPanel({ onClose }: SettingsPanelProps) {
  const { quality, setQuality, mood, setMood } = useUIStore()
  const { musicVolume, sfxVolume, setMusicVolume, setSfxVolume, currentStation, setCurrentStation } = useAudioStore()

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl bg-brand-cream p-6 shadow-2xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-brand-primary">Settings</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-brand-secondary/60 hover:bg-brand-secondary/10 hover:text-brand-secondary"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-6">
          {/* Environment Mood */}
          <div>
            <label className="mb-2 block text-sm font-medium text-brand-secondary">Environment</label>
            <div className="grid grid-cols-3 gap-2">
              {MOODS.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMood(m.id)}
                  className={`
                    rounded-lg p-3 text-center transition-all
                    ${mood === m.id
                      ? 'bg-brand-accent text-white shadow-lg'
                      : 'bg-brand-secondary/5 text-brand-primary hover:bg-brand-secondary/10'
                    }
                  `}
                >
                  <div className="text-lg font-medium">{m.label}</div>
                  <div className={`text-xs ${mood === m.id ? 'text-white/70' : 'text-brand-secondary/60'}`}>
                    {m.description}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Music Station */}
          <div>
            <label className="mb-2 block text-sm font-medium text-brand-secondary">Music Station</label>
            <select
              value={currentStation}
              onChange={(e) => setCurrentStation(e.target.value as MusicStation)}
              className="w-full rounded-lg border border-brand-secondary/20 bg-white px-4 py-2 text-brand-primary focus:border-brand-accent focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
            >
              {STATIONS.map((station) => (
                <option key={station.id} value={station.id}>
                  {station.label}
                </option>
              ))}
            </select>
          </div>

          {/* Music Volume */}
          <div>
            <label className="mb-2 block text-sm font-medium text-brand-secondary">Music Volume</label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={musicVolume}
              onChange={(e) => setMusicVolume(parseFloat(e.target.value))}
              className="w-full accent-brand-accent"
            />
            <div className="mt-1 text-right text-sm text-brand-secondary/60">{Math.round(musicVolume * 100)}%</div>
          </div>

          {/* SFX Volume */}
          <div>
            <label className="mb-2 block text-sm font-medium text-brand-secondary">Environment Sounds</label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={sfxVolume}
              onChange={(e) => setSfxVolume(parseFloat(e.target.value))}
              className="w-full accent-brand-accent"
            />
            <div className="mt-1 text-right text-sm text-brand-secondary/60">{Math.round(sfxVolume * 100)}%</div>
          </div>

          {/* Quality */}
          <div>
            <label className="mb-2 block text-sm font-medium text-brand-secondary">Graphics Quality</label>
            <select
              value={quality}
              onChange={(e) => setQuality(e.target.value as 'low' | 'medium' | 'high' | 'auto')}
              className="w-full rounded-lg border border-brand-secondary/20 bg-white px-4 py-2 text-brand-primary focus:border-brand-accent focus:outline-none focus:ring-2 focus:ring-brand-accent/20"
            >
              <option value="auto">Auto (Recommended)</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}
