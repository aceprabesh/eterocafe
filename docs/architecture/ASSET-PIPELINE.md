# Asset Pipeline

## Blender Workflow

### Model Preparation
1. Create or import model in Blender
2. Apply scale (Blender units = meters)
3. Triangulate faces
4. UV unwrap if not already done
5. Export as GLTF/GLB

### Export Settings
- Format: GLTF Binary (.glb)
- Include: Geometry, Materials, Textures (embedded or separate)
- Compression: Draco
- Apply modifiers
- Max texture size: 2048x2048

## Naming Conventions

```
models/
├── coffee_machine.glb
├── coffee_cup.glb
├── sofa.glb
├── table_round.glb
├── chair.glb
├── radio.glb
├── plant_large.glb
├── lamp_floor.glb
└── room_lounge.glb  # Full room (if not built from primitives)

textures/
├── wood_oak_512.webp
├── wood_oak_1024.webp
├── metal_brushed_512.webp
├── fabric_sofa_512.webp
├── concrete_floor_512.webp
└── window_view_1024.webp
```

## Placeholder Assets (Phase 1)

Phase 1 uses primitive geometries:
- Boxes, cylinders, spheres
- Basic materials (solid colors or simple textures)
- Easy to replace with proper models later

## GLTF Optimization Tools

1. **gltf-transform**: CLI for compression, resizing, optimization
2. **Blender glTF Exporter**: Direct export with Draco compression
3. **Online compressors**: For quick optimization during dev

## Phase 1 Asset List

| Asset | Type | Status |
|-------|------|--------|
| Floor | Primitive box | Placeholder |
| Walls | Primitive boxes | Placeholder |
| Ceiling | Primitive box | Placeholder |
| Windows | Primitive with texture | Placeholder |
| Coffee Machine | Primitive + basic model | Placeholder |
| Tables | Primitive cylinders | Placeholder |
| Chairs | Primitive boxes | Placeholder |
| Sofa | Primitive boxes | Placeholder |
| Radio | Primitive box | Placeholder |
| Cups | Primitive cylinders | Placeholder |
| Lights | Three.js lights | Native |

## Quality Gates

- Model loads within 2 seconds on average connection
- No console errors during load
- Textures power-of-2 dimensions
- Draco compression where beneficial
