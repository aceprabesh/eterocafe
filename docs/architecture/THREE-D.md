# 3D Architecture

## Core Stack

- **Three.js**: Core 3D engine
- **@react-three/fiber**: React renderer for Three.js
- **@react-three/drei**: Useful helpers (OrbitControls, useGLTF, etc.)

## Scene Organization

### Main Scene Composition
```
CoffeeLounge
├── Environment
│   ├── Floor
│   ├── Walls
│   ├── Ceiling
│   ├── Windows
│   └── Decorative Elements
├── Lighting
│   ├── Ambient Light
│   ├── Directional Light (sun)
│   ├── Point Lights (lamps)
│   └── Spot Lights (accents)
├── Objects
│   ├── CoffeeMachine (interactable)
│   ├── Tables (static/interactable)
│   ├── Chairs (interactable for sitting)
│   ├── Sofa (interactable)
│   ├── Radio (interactable)
│   └── Cups (pickable)
├── Player
│   ├── Camera (first-person)
│   └── Collision Boundary
└── Effects
    └── Post-processing (optional, low intensity)
```

## Player Controller

### Movement System
- **WASD**: Forward/Left/Backward/Right movement
- **Mouse**: Camera look (pointer lock)
- **E**: Interact with nearby objects
- **ESC**: Release pointer lock / open menu

### Camera Settings
- FOV: 70-75 (immersive but not disorienting)
- Near plane: 0.1
- Far plane: 1000
- Height: 1.6 units (eye level)
- Movement speed: 4-5 units/second

## Collision System

- Player has capsule collider (Rapier or custom)
- Room boundaries prevent exiting
- Furniture has simple box colliders
- Raycasting for ground detection

## Interaction System

### Interactable Interface
```typescript
interface Interactable {
  id: string;
  label: string;
  position: Vector3;
  range: number; // interaction range in units
  onInteract: () => void;
  highlightOnApproach?: boolean;
}
```

### Interaction Flow
1. Player approaches object within range
2. Object highlights (subtle outline or glow)
3. Interaction prompt appears
4. Player presses E
5. Interaction event fires
6. Object responds (animation, state change, etc.)

## Asset Pipeline

### Model Requirements
- Format: GLTF/GLB
- Max triangle count: 50k per object
- Texture resolution: 1024x1024 max (prefer 512x512)
- Draco compression enabled
- PBR materials (metallic/roughness workflow)

### Texture Requirements
- WebP or PNG format
- Power of 2 dimensions
- Max 2048x2048
- Compressed where possible

## Performance Guidelines

1. **Shadow Quality**: Single directional light with shadows, others baked
2. **Draw Calls**: Target < 50 draw calls
3. **LOD**: Use LOD for complex objects if needed
4. **Instancing**: Instanced meshes for repeated objects (chairs, cups)
5. **Baking**: Bake ambient occlusion and lighting where possible
6. **Post-processing**: Minimal - subtle vignette and tone mapping only

## Quality Presets

| Preset | Shadows | Textures | Post-processing | Target FPS |
|--------|---------|----------|-----------------|------------|
| Low    | Off     | 512px    | Off             | 60         |
| Medium | Simple  | 1024px   | Minimal         | 60         |
| High   | Soft    | 2048px   | Subtle          | 60         |
| Auto   | Based on device capability |  | |
