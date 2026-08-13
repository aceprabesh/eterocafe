# Phase 2: Interactive Experience

## Objective

Transform the functional 3D room into an enjoyable virtual coffee-break experience with meaningful interactions.

## Scope

### Coffee System (Complete Flow)
1. Approach coffee machine
2. Interact → Coffee selection UI appears
3. Select drink type (Espresso, Latte, Cappuccino, etc.)
4. Machine animation starts
5. Brewing progress shown
6. Coffee pours with steam effect
7. Cup ready notification
8. Pick up cup
9. Carry cup (visible in view)
10. Place cup on table
11. Drink animation/relaxation

### Environment Interactions
- Sit on sofa (triggered by approach + interaction)
- Sit at chair/table
- Control lights (on/off, brightness)
- Control radio (change stations)
- Interact with decorative objects
- Window blinds (future)

### Environment Moods
- Morning
- Day
- Rain
- Evening
- Night

(Implement with lighting/color grading shifts, not expensive dynamic systems)

### Music Stations
- Coffee House
- Coding Break
- Rainy Evening
- Late Night
- Lo-Fi
- Calm
- Nepali

### Polish
- Tasteful animations on all interactions
- Interaction feedback (sounds, visual)
- Environmental SFX
- Coffee machine sounds
- Steam particles
- Improved lighting quality
- Smooth state transitions

## Tasks (Draft)

### P2-001: Coffee State Machine
Implement proper state machine for coffee brewing flow

### P2-002: Coffee Selection UI
Modal/overlay for selecting drink type

### P2-003: Coffee Machine Animation
Animated coffee machine model (pour, steam)

### P2-004: Cup Generation
Spawn cup with coffee when brewing completes

### P2-005: Cup Pickup System
Pick up and carry cup while in scene

### P2-006: Cup Placement
Place cup on valid surfaces (tables)

### P2-007: Drinking Animation
Consume coffee / relaxation state

### P2-008: Seating System
Sit on sofa/chairs with camera adjustment

### P2-009: Light Controls
Toggle and dim lights in scene

### P2-010: Radio Stations
Implement station switching

### P2-011: Environment Moods
Day/evening/night lighting presets

### P2-012: Enhanced Ambient Audio
Rain sounds, coffee machine sounds

### P2-013: UI Polish
Interaction feedback, better prompts

### P2-014: Performance Verification
Confirm performance remains acceptable

## Dependencies

- P2-001 through P2-006: P1-017 (coffee machine interaction)
- P2-008: P1-015 (collision), P1-012 (seating objects)
- P2-009: P1-010 (lighting objects)
- P2-010: P1-013 (radio object), P1-018 (audio)
- P2-011: P1-020 (quality controls)
- P2-012: P2-006, P2-003

## Acceptance Gate

```
[ ] complete coffee interaction works
[ ] drink selection works
[ ] brewing state cannot become corrupted
[ ] cup pickup works
[ ] cup carry works
[ ] cup placement works
[ ] interaction system remains reusable
[ ] seating works if implemented
[ ] music station switching works
[ ] audio state remains stable
[ ] environment effects do not destroy FPS
[ ] game state resets safely
[ ] no interaction soft locks
[ ] automated tests pass
[ ] production build passes
```

## Explicitly Excluded

- Multiplayer
- Corporate tenants
- User accounts
- Cloud save
- Advanced inventory
