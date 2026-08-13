# Interactions Architecture

## Design Principles

1. **Reusability**: Single interaction system works for all objects
2. **Consistency**: Same interaction flow for all objects
3. **Non-blocking**: Interactions don't freeze gameplay
4. **Feedback**: Clear visual/audio feedback for all interactions

## Interaction Manager

The InteractionManager runs in the game loop:
1. Check player position against all interactables
2. Find nearest interactable within range
3. Show highlight and prompt
4. Handle interaction input
5. Trigger interaction callbacks

## Interactable Component

```tsx
interface InteractableProps {
  id: string;
  label: string;
  range?: number; // default: 2 units
  highlightOnApproach?: boolean;
  onInteract: () => void;
  children: React.ReactNode;
}
```

## Usage Example

```tsx
<Interactable
  id="coffee-machine"
  label="Use Coffee Machine"
  range={2.5}
  onInteract={handleCoffeeMachine}
>
  <CoffeeMachineModel />
</Interactable>
```

## Object Types

### Passive Objects
- Walls, floor, ceiling - not interactable
- Decorative objects (plants, pictures) - not interactable

### Functional Objects
- **CoffeeMachine**: Opens coffee selection UI
- **Radio**: Changes music station
- **Lights**: Toggles light on/off
- **Doors**: Opens/closes (future)

### Pickable Objects
- **CoffeeCup**: Can be picked up and carried
- Triggers carried-object state in player

### Seating Objects
- **Sofa**: Player can sit
- **Chair**: Player can sit

## State Machine for Carried Objects

```
NONE → APPROACHING → PICKED_UP → CARRYING → PLACING → NONE
                              ↓
                        DRINKING → FINISHED → NONE
```

## Exclusions

- No drag-and-drop
- No multi-object manipulation
- No inventory UI in Phase 1
