# Phase 1: Foundation + 3D Lounge

## Objective

Establish the technical foundation for Eterosoft Coffee Break and deliver a functional 3D lounge environment with basic movement and interaction.

## Scope

### Application Foundation
- Next.js 14 with App Router
- TypeScript strict mode
- Tailwind CSS
- React Three Fiber + Drei
- Zustand state management
- Project folder structure
- ESLint + Prettier
- Type checking (tsc)

### Entry Experience
- Elegant landing/entry screen
- "Enter Coffee Break" button
- Loading screen with progress indicator
- Smooth transition to 3D world

### 3D Lounge Environment
- One complete room (lounge)
- Floor, walls, ceiling, windows
- Coffee machine area
- Seating area (sofa, chairs)
- Table area
- Radio/music area
- Basic decorative elements
- Eterosoft branding elements

### Player Controller
- First-person camera
- WASD movement
- Mouse look (pointer lock)
- Movement speed: ~4 units/second
- Collision boundaries (cannot walk through walls)
- Cannot accidentally leave the room

### Interaction System
- Reusable Interactable component
- Range-based detection
- Visual highlight on approach
- Interaction prompt (press E)
- Works with any future object

### Coffee Machine Placeholder
- Present in scene
- Interactable (E to use)
- Highlight on approach
- Fires interaction event
- Does NOT need complete brewing in Phase 1

### Audio Foundation
- AudioProvider interface
- Ambient audio playback
- Music playback with play/pause
- Volume controls (music, SFX)
- Settings persistence (localStorage)

### Settings
- Music volume slider
- SFX volume slider
- Quality level (Low/Medium/High/Auto)
- Settings persist in localStorage

### Quality/Performance
- Quality presets (Low/Medium/High/Auto)
- Graceful degradation
- Basic FPS target

## Tasks

### P1-001: Repository Bootstrap
**Objective**: Initialize the monorepo structure with pnpm workspaces
**Context**: Set up package.json files for apps/web and packages/
**Files affected**: Root package.json, pnpm-workspace.yaml
**Requirements**:
- Create root package.json with workspaces: ['apps/*', 'packages/*']
- Create pnpm-workspace.yaml
- Install dependencies successfully
**Exclusions**: Do not create all package contents yet
**Acceptance**: `pnpm install` succeeds at root
**Verification**: `pnpm install` && `pnpm ls` shows workspaces

### P1-002: Web App Foundation
**Objective**: Create Next.js 14 app with TypeScript and Tailwind
**Context**: Initialize the main web application
**Files affected**: apps/web/package.json, apps/web/src/app/
**Requirements**:
- Next.js 14 with App Router
- TypeScript strict mode
- Tailwind CSS configured
- ESLint + Prettier
- Clean App Router structure
**Exclusions**: Do not add 3D libraries yet
**Acceptance**: `pnpm build` succeeds without errors
**Verification**: `pnpm --filter web build` passes

### P1-003: Three.js Package Foundation
**Objective**: Create packages/three with React Three Fiber setup
**Context**: Establish the 3D component library
**Files affected**: packages/three/package.json, packages/three/src/
**Requirements**:
- @react-three/fiber ^8.0
- @react-three/drei ^9.0
- TypeScript types
- Basic Canvas component
**Exclusions**: Do not create actual scene yet
**Acceptance**: Can import Canvas from @/three
**Verification**: TypeScript compiles without errors

### P1-004: Game State Package
**Objective**: Create packages/game-state with Zustand stores
**Context**: Establish game state management
**Files affected**: packages/game-state/package.json, packages/game-state/src/
**Requirements**:
- Zustand ^4.0
- UI State store (loading, screens, settings)
- Game State store (player position, interactions)
- TypeScript interfaces
**Exclusions**: Do not create interaction logic yet
**Acceptance**: Can use stores with proper typing
**Verification**: `pnpm --filter game-state typecheck` passes

### P1-005: Audio Package
**Objective**: Create packages/audio with AudioProvider abstraction
**Context**: Establish audio infrastructure
**Files affected**: packages/audio/package.json, packages/audio/src/
**Requirements**:
- AudioProvider interface
- YouTubeProvider implementation (initial)
- Audio state store
- Volume controls
**Exclusions**: Do not implement complete music UI
**Acceptance**: AudioProvider interface is swappable
**Verification**: Interface matches specification

### P1-006: Landing Page
**Objective**: Create elegant landing/entry screen
**Context**: First impression for users
**Files affected**: apps/web/src/app/page.tsx
**Requirements**:
- Eterosoft branding
- "Enter Coffee Break" button
- Smooth animations
- Premium, calm aesthetic
- Responsive layout
**Exclusions**: No 3D content yet
**Acceptance**: Landing page looks polished and matches brand
**Verification**: Visual inspection, responsive at mobile widths

### P1-007: Loading Screen
**Objective**: Create loading experience with progress
**Context**: Bridge between landing and 3D world
**Files affected**: apps/web/src/app/coffee-break/page.tsx, loading components
**Requirements**:
- Progress indicator (0-100%)
- Smooth progress updates
- Loading state management
- Asset preloading
**Exclusions**: Not full asset optimization
**Acceptance**: Shows progress during scene load
**Verification**: Loading screen displays during transition

### P1-008: Coffee Break Route & 3D Canvas
**Objective**: Set up the 3D experience route and Canvas
**Context**: Main 3D experience container
**Files affected**: apps/web/src/app/coffee-break/page.tsx
**Requirements**:
- Full-screen Canvas
- Camera setup
- Basic lighting
- No scene objects yet
**Exclusions**: Do not add lounge objects yet
**Acceptance**: Canvas renders without errors
**Verification**: Page loads, no console errors

### P1-009: Lounge Scene Foundation
**Objective**: Create basic room geometry (floor, walls, ceiling)
**Context**: Establish the room container
**Files affected**: packages/three/src/scenes/CoffeeLounge/
**Requirements**:
- Floor plane
- 4 walls
- Ceiling
- Collision boundaries
- Basic materials (placeholder textures OK)
**Exclusions**: Detailed furniture
**Acceptance**: Room renders, player collides with walls
**Verification**: Cannot walk through walls

### P1-010: Lounge Objects - Static
**Objective**: Add static decorative objects to scene
**Context**: Fill the lounge with atmosphere
**Files affected**: packages/three/src/objects/, packages/three/src/environment/
**Requirements**:
- Windows with view texture
- Floor lamp
- Plant decorations
- Picture frames
- Shelving
- Eterosoft branding elements (logo, sign)
**Exclusions**: Interactive objects
**Acceptance**: Scene feels furnished and branded
**Verification**: Visual inspection

### P1-011: Lounge Objects - Coffee Machine Area
**Objective**: Add coffee machine and counter
**Context**: Central interaction point
**Files affected**: packages/three/src/objects/CoffeeMachine/
**Requirements**:
- Coffee machine model (primitive OK)
- Counter/prep area
- Cup station
- Visual coffee theme
**Exclusions**: Brewing logic
**Acceptance**: Coffee area clearly identifiable
**Verification**: Visual inspection

### P1-012: Lounge Objects - Seating Area
**Objective**: Add seating furniture
**Context**: Relaxation zone
**Files affected**: packages/three/src/objects/Sofa/, packages/three/src/objects/Chair/
**Requirements**:
- Sofa (or couch)
- Armchair or additional seating
- Coffee table
- Side table
**Exclusions**: Sitting mechanics
**Acceptance**: Seating visible and appropriate scale
**Verification**: Visual inspection, correct proportions

### P1-013: Lounge Objects - Radio/Music Area
**Objective**: Add radio/music station
**Context**: Audio control zone
**Files affected**: packages/three/src/objects/Radio/
**Requirements**:
- Radio or music player model
- Speaker(s)
- Positioned in lounge
**Exclusions**: Music playback logic
**Acceptance**: Radio visible in scene
**Verification**: Visual inspection

### P1-014: Player Controller
**Objective**: Implement first-person player movement
**Context**: Core locomotion
**Files affected**: packages/three/src/player/PlayerController.tsx
**Requirements**:
- WASD movement
- Mouse look (pointer lock on click)
- Movement speed ~4 units/second
- Camera height ~1.6 units
- ESC to release pointer
**Exclusions**: Running, jumping
**Acceptance**: Smooth first-person movement
**Verification**: Can move around room freely

### P1-015: Collision System
**Objective**: Prevent player from walking through geometry
**Context**: Physics/boundaries
**Files affected**: Player controller, scene colliders
**Requirements**:
- Wall collisions
- Furniture collisions (at least major pieces)
- Cannot leave room bounds
- Smooth collision response
**Exclusions**: Detailed physics
**Acceptance**: Cannot walk through walls or major furniture
**Verification**: Attempting to walk through wall stops player

### P1-016: Interaction System
**Objective**: Create reusable interaction infrastructure
**Context**: Foundation for all future interactions
**Files affected**: packages/three/src/interactions/
**Requirements**:
- Interactable component (id, label, range, onInteract)
- InteractionManager (range checking, highlighting, prompts)
- Visual feedback on approach
- "Press E to [action]" prompt
**Exclusions**: Object-specific logic
**Acceptance**: Any object can use Interactable wrapper
**Verification**: Coffee machine demonstrates system works

### P1-017: Coffee Machine Interaction
**Objective**: Make coffee machine interactable
**Context**: First real interaction
**Files affected**: packages/three/src/objects/CoffeeMachine/
**Requirements**:
- Highlight on approach
- "Press E to use Coffee Machine" prompt
- Interaction fires event on press
- Phase 1: Logs to console or shows temporary message
**Exclusions**: Brewing UI, coffee selection, cup generation
**Acceptance**: Can see prompt and trigger interaction
**Verification**: E key near coffee machine shows prompt and fires event

### P1-018: Audio Controls
**Objective**: Integrate audio package with 3D scene
**Context**: Sound experience
**Files affected**: apps/web/src/app/coffee-break/, audio package integration
**Requirements**:
- Music play/pause toggle
- Volume controls
- Ambient sounds
- Radio interacts with audio system (future: changes station)
**Exclusions**: Full music UI
**Acceptance**: Music plays, volume works
**Verification**: Can hear music, adjust volume

### P1-019: Settings UI
**Objective**: Create settings panel
**Context**: User preferences
**Files affected**: UI components, settings store
**Requirements**:
- Music volume slider
- SFX volume slider
- Quality level dropdown
- Settings icon/button to open
- Close button to dismiss
**Exclusions**: Advanced settings
**Acceptance**: Settings accessible and persist
**Verification**: Change setting, refresh, setting retained

### P1-020: Quality Controls
**Objective**: Implement quality presets
**Context**: Performance management
**Files affected**: Three.js Canvas configuration
**Requirements**:
- Low/Medium/High/Auto options
- Apply to renderer (shadows, pixel ratio, etc.)
- Auto detect basic capability
- Persist user choice
**Exclusions**: Dynamic quality adjustment during play
**Acceptance**: Quality setting affects rendering
**Verification**: High vs Low visible difference

### P1-021: Responsive Fallback
**Objective**: Ensure graceful mobile experience
**Context**: Mobile compatibility
**Files affected**: UI components, app layout
**Requirements**:
- Mobile doesn't crash
- Responsive UI layouts
- Touch-friendly buttons
- Pointer lock handled gracefully
- "Desktop recommended" message if needed
**Exclusions**: Full mobile game controls
**Acceptance**: Mobile loads page without error
**Verification**: Open on mobile, no crash

### P1-022: Polish - Transitions
**Objective**: Smooth transitions between states
**Context**: Premium feel
**Files affected**: Page transitions, loading states
**Requirements**:
- Landing → Loading transition
- Loading → 3D scene transition
- Smooth camera fade-in
**Exclusions**: Complex post-processing
**Acceptance**: No jarring state changes
**Verification**: Transitions feel smooth

### P1-023: Testing Foundation
**Objective**: Set up testing infrastructure
**Context**: Quality assurance
**Files affected**: Test configuration, basic tests
**Requirements**:
- Vitest or Jest configured
- React Testing Library
- Test game state transitions
- Test interaction system
- Test audio state
**Exclusions**: Full e2e test suite
**Acceptance**: Tests run and pass
**Verification**: `pnpm test` runs

### P1-024: Final Verification
**Objective**: Phase 1 acceptance gate
**Context**: Confirm all requirements met
**Files affected**: All
**Requirements**: See Phase 1 Acceptance Gate below
**Exclusions**: None
**Acceptance**: All gate items checked
**Verification**: Full test suite passes

## Dependencies

- P1-001 must complete before P1-002, P1-003
- P1-002 must complete before P1-004, P1-005
- P1-003 must complete before P1-008, P1-009
- P1-006 must complete before P1-007
- P1-007 must complete before P1-008
- P1-009 must complete before P1-014, P1-015
- P1-014 must complete before P1-016
- P1-016 must complete before P1-017
- P1-017 needs P1-011 (coffee machine area)

## Acceptance Criteria (Phase Gate)

```
[ ] pnpm install succeeds
[ ] pnpm lint succeeds
[ ] pnpm typecheck succeeds
[ ] pnpm test succeeds
[ ] pnpm build succeeds
[ ] application starts without console errors
[ ] lounge loads consistently
[ ] player can move properly
[ ] player cannot walk through primary boundaries
[ ] camera behaves correctly
[ ] interaction system works
[ ] coffee machine can be interacted with
[ ] audio controls work
[ ] settings persist
[ ] loading state works
[ ] basic responsive UI works
[ ] mobile does not crash
[ ] assets are loaded safely
[ ] no major memory leaks
[ ] normal laptop performance is acceptable
```

## Performance Requirements

- 60 FPS target on modern laptop
- < 5 second initial load
- Graceful 30 FPS floor on mobile
- < 50 draw calls
- < 100k triangles

## Definition of Done

1. All tasks completed and verified
2. Phase gate passes 100%
3. No console errors on load
4. Clean TypeScript (no any, no suppressed errors)
5. Documentation accurate and current
6. Tests pass
7. Build succeeds
8. Memory stable over 10 minutes

## Explicitly Excluded

- Authentication/user accounts
- Database/backend
- NestJS API
- PostgreSQL/Redis
- Corporate tenant system
- Admin portal
- Analytics
- Multiplayer
- Employee profiles
- Full coffee brewing flow
- Achievements/inventory
- Character avatars
- Voice/text chat
