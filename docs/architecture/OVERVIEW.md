# Architecture Overview

## Project Structure

```
coffee-break/
├── apps/
│   └── web/                 # Next.js application
├── packages/
│   ├── ui/                  # Shared UI components
│   ├── three/               # 3D scene components and utilities
│   ├── game-state/          # Zustand game state management
│   ├── audio/               # Audio provider abstraction
│   └── config/              # Shared configuration
├── docs/
│   ├── architecture/        # Architecture documentation
│   └── phases/              # Phase planning documents
└── public/
    ├── models/              # GLTF/GLB 3D assets
    ├── textures/            # Texture files
    └── audio/               # Audio files
```

## Technology Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **3D Engine**: Three.js via @react-three/fiber and @react-three/drei
- **Physics**: @react-three/rapier (optional, use sparingly)
- **State**: Zustand (separate UI state from game state)

## Architecture Principles

1. **Separation of Concerns**: 3D scene logic is isolated from UI and business logic
2. **Reusable Components**: Interaction system works across all interactable objects
3. **Provider Abstraction**: Audio provider can be swapped without changing application logic
4. **Performance First**: Browser-based targeting normal laptops

## Key Architectural Decisions

### State Management
- **UI State**: React Context or lightweight Zustand store for settings, menus
- **Game State**: Zustand store for player position, inventory, interaction states
- **3D State**: Local component state where possible to avoid React re-renders

### 3D Component Structure
```
packages/three/src/
├── scenes/
│   └── CoffeeLounge/       # Main scene composition
├── objects/
│   ├── CoffeeMachine/       # Self-contained object + interaction
│   ├── CoffeeCup/
│   ├── Table/
│   ├── Sofa/
│   └── Radio/
├── player/
│   └── PlayerController.tsx
├── interactions/
│   ├── InteractionManager.tsx
│   └── Interactable.tsx
├── environment/
│   ├── Lighting.tsx
│   └── Environment.tsx
└── camera/
    └── CameraController.tsx
```

## Phase Roadmap

- **Phase 1**: Foundation - 3D lounge, movement, basic interaction
- **Phase 2**: Interactive - coffee system, seating, music, environment moods
- **Phase 3**: Corporate - auth, tenants, deployment

## Performance Targets

- 60 FPS on modern laptops
- < 5 second initial load
- Graceful degradation on mobile
- GLTF optimization required (max 100k triangles per scene)
