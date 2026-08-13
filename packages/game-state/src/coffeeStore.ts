import { create } from 'zustand'
import {
  CoffeeStore,
  CoffeeState,
  CoffeeDrink,
  DEFAULT_COFFEE_STATE,
  canTransition,
  DRINKS,
} from './coffee'

export const useCoffeeStore = create<CoffeeStore>()((set, get) => {
  let brewTimer: ReturnType<typeof setTimeout> | null = null

  const clearBrewTimer = () => {
    if (brewTimer) {
      clearTimeout(brewTimer)
      brewTimer = null
    }
  }

  return {
    ...DEFAULT_COFFEE_STATE,

    openSelection: () => {
      const { state, canTransitionTo } = get()
      if (canTransitionTo('selecting')) {
        set({ state: 'selecting' })
      }
    },

    selectDrink: (drink: CoffeeDrink) => {
      const { state, canTransitionTo } = get()
      if (canTransitionTo('selecting')) {
        set({ selectedDrink: drink })
      }
    },

    startBrewing: () => {
      const { state, selectedDrink, canTransitionTo } = get()
      if (!selectedDrink) return

      if (canTransitionTo('preparing')) {
        set({ state: 'preparing', progress: 0 })

        const drinkInfo = DRINKS[selectedDrink]
        const brewDuration = drinkInfo.brewDuration
        const preparingDuration = brewDuration * 0.6 // 60% for preparation
        const pouringDuration = brewDuration * 0.4 // 40% for pouring

        // Transition to pouring after preparation
        brewTimer = setTimeout(() => {
          const currentState = get().state
          if (currentState === 'preparing') {
            set({ state: 'pouring', progress: 60 })

            // Transition to ready after pouring
            brewTimer = setTimeout(() => {
              const currentState2 = get().state
              if (currentState2 === 'pouring') {
                set({ state: 'ready', progress: 100 })
                console.log(`[Coffee] ${drinkInfo.name} is ready!`)
              }
            }, pouringDuration)
          }
        }, preparingDuration)
      }
    },

    setProgress: (progress: number) => {
      const { state } = get()
      if (state === 'preparing' || state === 'pouring') {
        set({ progress: Math.min(100, Math.max(0, progress)) })
      }
    },

    completePouring: () => {
      const { state, canTransitionTo } = get()
      if (canTransitionTo('ready')) {
        clearBrewTimer()
        set({ state: 'ready', progress: 100 })
      }
    },

    pickup: () => {
      const { state, canTransitionTo } = get()
      if (canTransitionTo('pickedUp')) {
        set({ state: 'pickedUp' })
      }
    },

    place: (position: [number, number, number], at: string) => {
      const { state, canTransitionTo } = get()
      if (canTransitionTo('placed')) {
        set({
          state: 'placed',
          placedPosition: position,
          placedAt: at,
        })
      }
    },

    consume: () => {
      const { state, canTransitionTo } = get()
      if (canTransitionTo('consumed')) {
        set({ state: 'consumed' })
      }
    },

    cancel: () => {
      clearBrewTimer()
      const { state, canTransitionTo } = get()
      if (canTransitionTo('cancelled')) {
        set({ state: 'cancelled' })
      }
    },

    reset: () => {
      clearBrewTimer()
      set(DEFAULT_COFFEE_STATE)
    },

    canTransitionTo: (nextState: CoffeeState) => {
      const { state } = get()
      return canTransition(state, nextState)
    },
  }
})
