# Frontend Architecture

## Application Structure

```
apps/web/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Landing / entry screen
│   │   └── coffee-break/    # 3D experience route
│   │       └── page.tsx
│   ├── components/
│   │   ├── ui/              # 2D UI overlay components
│   │   └── three/           # 3D scene components (delegated to packages/three)
│   ├── hooks/               # Custom React hooks
│   ├── stores/              # Zustand stores
│   └── lib/                 # Utilities
```

## State Management

### UI State (Zustand)
```typescript
interface UIState {
  isLoading: boolean;
  loadingProgress: number;
  currentScreen: 'landing' | 'coffee-break';
  settingsOpen: boolean;
  activeQuality: 'low' | 'medium' | 'high' | 'auto';
}
```

### Game State (Zustand)
```typescript
interface GameState {
  playerPosition: [number, number, number];
  playerRotation: number;
  isInteracting: boolean;
  interactionTarget: string | null;
  carriedObject: string | null;
}
```

## Entry Flow

1. User visits `/` → Landing screen with "Enter Coffee Break" button
2. Click → Loading screen with progress
3. Assets preload → Smooth transition to `/coffee-break`
4. 3D scene initializes → Player spawns at entry point

## Responsive Strategy

- Desktop: Full 3D experience with mouse/keyboard
- Mobile: Simplified UI, touch controls as future enhancement
- Low-end devices: Reduced quality preset

## Key Dependencies

- `next`: ^14.0.0
- `react`: ^18.0.0
- `zustand`: ^4.0.0
- `@react-three/fiber`: ^8.0.0
- `@react-three/drei`: ^9.0.0
- `tailwindcss`: ^3.4.0
