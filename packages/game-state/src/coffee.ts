// Coffee state machine types
export type CoffeeDrink = 'espresso' | 'cappuccino' | 'latte' | 'black'

export interface DrinkInfo {
  id: CoffeeDrink
  name: string
  description: string
  brewDuration: number // milliseconds
}

export const DRINKS: Record<CoffeeDrink, DrinkInfo> = {
  espresso: {
    id: 'espresso',
    name: 'Espresso',
    description: 'Rich and bold single shot',
    brewDuration: 2000,
  },
  cappuccino: {
    id: 'cappuccino',
    name: 'Cappuccino',
    description: 'Espresso with steamed milk foam',
    brewDuration: 3000,
  },
  latte: {
    id: 'latte',
    name: 'Latte',
    description: 'Smooth espresso with milk',
    brewDuration: 3500,
  },
  black: {
    id: 'black',
    name: 'Black Coffee',
    description: 'Classic filtered coffee',
    brewDuration: 2500,
  },
}

// Coffee state machine states
export type CoffeeState =
  | 'idle'
  | 'selecting'
  | 'preparing'
  | 'pouring'
  | 'ready'
  | 'pickedUp'
  | 'placed'
  | 'consumed'
  | 'cancelled'

// Valid state transitions
const VALID_TRANSITIONS: Record<CoffeeState, CoffeeState[]> = {
  idle: ['selecting', 'cancelled'],
  selecting: ['preparing', 'idle', 'cancelled'],
  preparing: ['pouring', 'cancelled'],
  pouring: ['ready', 'cancelled'],
  ready: ['pickedUp', 'idle', 'cancelled'],
  pickedUp: ['placed', 'idle', 'cancelled'],
  placed: ['consumed', 'idle', 'pickedUp', 'cancelled'],
  consumed: ['idle'],
  cancelled: ['idle'],
}

export interface CoffeeMachineState {
  state: CoffeeState
  selectedDrink: CoffeeDrink | null
  progress: number // 0-100 brewing progress
  placedPosition: [number, number, number] | null
  placedAt: string | null // seat or table id
}

export interface CoffeeMachineActions {
  openSelection: () => void
  selectDrink: (drink: CoffeeDrink) => void
  startBrewing: () => void
  setProgress: (progress: number) => void
  completePouring: () => void
  pickup: () => void
  place: (position: [number, number, number], at: string) => void
  consume: () => void
  cancel: () => void
  reset: () => void
  canTransitionTo: (nextState: CoffeeState) => boolean
}

export type CoffeeStore = CoffeeMachineState & CoffeeMachineActions

// Check if transition is valid
export function canTransition(current: CoffeeState, next: CoffeeState): boolean {
  return VALID_TRANSITIONS[current]?.includes(next) ?? false
}

// Default state
export const DEFAULT_COFFEE_STATE: CoffeeMachineState = {
  state: 'idle',
  selectedDrink: null,
  progress: 0,
  placedPosition: null,
  placedAt: null,
}
