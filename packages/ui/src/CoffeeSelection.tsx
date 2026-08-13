'use client'

import { useCoffeeStore, DRINKS, type CoffeeDrink } from '@coffee-break/game-state'

interface CoffeeSelectionProps {
  onClose: () => void
}

export function CoffeeSelection({ onClose }: CoffeeSelectionProps) {
  const { selectDrink, startBrewing, state } = useCoffeeStore()
  const selectedDrink = useCoffeeStore((s) => s.selectedDrink)

  const handleSelect = (drink: CoffeeDrink) => {
    selectDrink(drink)
  }

  const handleBrew = () => {
    if (selectedDrink) {
      startBrewing()
      onClose()
    }
  }

  const handleCancel = () => {
    useCoffeeStore.getState().reset()
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl bg-brand-cream p-6 shadow-2xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-brand-primary">Choose Your Coffee</h2>
          <button
            onClick={handleCancel}
            className="rounded-lg p-2 text-brand-secondary/60 hover:bg-brand-secondary/10 hover:text-brand-secondary"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="mb-6 space-y-3">
          {(Object.values(DRINKS)).map((drink) => (
            <button
              key={drink.id}
              onClick={() => handleSelect(drink.id)}
              className={`
                w-full rounded-xl p-4 text-left transition-all
                ${selectedDrink === drink.id
                  ? 'bg-brand-accent text-white shadow-lg'
                  : 'bg-brand-secondary/5 text-brand-primary hover:bg-brand-secondary/10'
                }
              `}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">{drink.name}</h3>
                  <p className={`text-sm ${selectedDrink === drink.id ? 'text-white/70' : 'text-brand-secondary/60'}`}>
                    {drink.description}
                  </p>
                </div>
                <div className={`text-sm ${selectedDrink === drink.id ? 'text-white/70' : 'text-brand-secondary/40'}`}>
                  {drink.brewDuration / 1000}s
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleCancel}
            className="flex-1 rounded-xl bg-brand-secondary/10 py-3 font-medium text-brand-secondary transition-colors hover:bg-brand-secondary/20"
          >
            Cancel
          </button>
          <button
            onClick={handleBrew}
            disabled={!selectedDrink}
            className={`
              flex-1 rounded-xl py-3 font-medium transition-all
              ${selectedDrink
                ? 'bg-brand-accent text-white shadow-lg hover:bg-brand-accent/90'
                : 'bg-brand-secondary/20 text-brand-secondary/40 cursor-not-allowed'
              }
            `}
          >
            Brew {selectedDrink ? DRINKS[selectedDrink].name : ''}
          </button>
        </div>
      </div>
    </div>
  )
}
