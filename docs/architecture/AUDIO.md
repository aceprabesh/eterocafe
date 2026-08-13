# Audio Architecture

## Provider Abstraction

The audio system uses a provider interface to decouple application logic from audio source:

```typescript
export interface AudioProvider {
  play(): Promise<void> | void;
  pause(): void;
  next(): void;
  previous(): void;
  setVolume(volume: number): void;
  getCurrentTrack?: () => Track | null;
  getQueue?: () => Track[];
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  duration?: number;
}
```

## Provider Implementations

### YouTubeProvider (Initial)
- Uses YouTube IFrame API
- Fallback to YouTube embed for audio-only
- **Limitation**: Depends on YouTube availability

### FileProvider (Future)
- Local audio file playback
- For corporate environments without internet

### StreamingProvider (Future)
- Corporate streaming service integration

## Audio Types

### 1. Music (Background)
- Loops during session
- Controlled via Radio object or settings
- Volume: 0-100, default 50

### 2. Ambient / SFX
- Rain on windows
- Coffee machine sounds
- Footsteps
- Door sounds
- Volume: 0-100, default 70

### 3. UI Sounds
- Button clicks
- Notification pings
- Volume: System volume or separate setting

## Audio Store (Zustand)

```typescript
interface AudioState {
  musicVolume: number;
  sfxVolume: number;
  currentTrack: Track | null;
  isPlaying: boolean;
  provider: AudioProvider;
}
```

## Implementation in React Three Fiber

Audio context should initialize on first user interaction (click to enter).

Use `@react-three/drei` useAudio or custom AudioSource component for positional audio where needed (e.g., radio has spatial audio).

## Exclusions for Phase 1

- No speech/dialogue
- No voice chat
- No 3D positional audio beyond simple falloff
