# Performance Architecture

## Performance Budget

| Metric | Target | Minimum |
|--------|--------|---------|
| Initial Load | < 5s | < 10s |
| Frame Rate | 60 FPS | 30 FPS |
| Draw Calls | < 50 | < 100 |
| Triangle Count | < 100k | < 200k |
| Texture Memory | < 256MB | < 512MB |
| JS Bundle (initial) | < 500KB | < 1MB |

## Performance Strategies

### 1. Asset Loading
- Lazy load non-critical assets
- Use loading manager for progress tracking
- Draco-compressed GLTF files
- Texture atlasing where beneficial

### 2. Rendering
- Limited real-time shadows (1 light max)
- Frustum culling (automatic in Three.js)
- Level-of-detail (LOD) for complex models
- Instanced meshes for repeated geometry

### 3. React/Re-renders
- Local component state for 3D transforms
- Avoid React re-renders in game loop
- Use `useFrame` for animations (not React state)
- Zustand selectors to minimize subscriptions

### 4. JavaScript
- Code splitting per route
- Dynamic imports for 3D components
- No heavy computation in render loop

## Quality Presets

### Low (Mobile/Low-end)
- Shadows: Off
- Texture resolution: 512px
- Post-processing: Off
- Reflections: Off
- Anti-aliasing: Off

### Medium (Default)
- Shadows: Single soft shadow
- Texture resolution: 1024px
- Post-processing: Minimal (vignette only)
- Reflections: Screen-space (optional)
- Anti-aliasing: FXAA

### High (High-end)
- Shadows: Soft shadows
- Texture resolution: 2048px
- Post-processing: Subtle
- Reflections: SSR (if performant)
- Anti-aliasing: SMAA

### Auto (Default)
- Detect device capability
- Apply appropriate preset
- Allow manual override

## Profiling Tools

- **Chrome DevTools Performance tab**: Frame timing
- **React DevTools Profiler**: React re-renders
- **Three.js stats**: draw calls, triangles, FPS
- **Lighthouse**: Overall page performance

## Monitoring

- Monitor FPS in real-time (stats panel in dev)
- Log long task durations
- Track memory usage with `performance.measureMemory()`

## Targets

- 60 FPS on MacBook Pro 13" (2020)
- 30+ FPS on mid-range Android phone
- No memory leaks after 30 minutes of play
