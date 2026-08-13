import { describe, it, expect } from 'vitest'
import { DRINKS } from '@coffee-break/game-state'

describe('CoffeeState Machine', () => {
  describe('Drinks Configuration', () => {
    it('should have all four drinks', () => {
      expect(Object.keys(DRINKS)).toHaveLength(4)
      expect(DRINKS.espresso).toBeDefined()
      expect(DRINKS.cappuccino).toBeDefined()
      expect(DRINKS.latte).toBeDefined()
      expect(DRINKS.black).toBeDefined()
    })

    it('should have valid drink info structure', () => {
      const espresso = DRINKS.espresso
      expect(espresso.id).toBe('espresso')
      expect(espresso.name).toBe('Espresso')
      expect(typeof espresso.description).toBe('string')
      expect(espresso.brewDuration).toBeGreaterThan(0)
      expect(espresso.brewDuration).toBeLessThan(10000)
    })

    it('should have different brew durations for different drinks', () => {
      // Espresso should be faster than Latte
      expect(DRINKS.espresso.brewDuration).toBeLessThan(DRINKS.latte.brewDuration)
      // Cappuccino should be between espresso and latte
      expect(DRINKS.espresso.brewDuration).toBeLessThan(DRINKS.cappuccino.brewDuration)
      expect(DRINKS.cappuccino.brewDuration).toBeLessThan(DRINKS.latte.brewDuration)
    })
  })
})
